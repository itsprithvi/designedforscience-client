import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/06-centripetal-force.md
 * No physics kit yet: the ball, peg, car, Earth, Moon and drum are counters,
 * circles and polygons; forces and velocities are segments with arrow heads.
 * Top view, circle centre O = (190, 240), 140 scene units per metre, angles
 * measured anticlockwise from the right. Persistent ids: path, peg, pegL,
 * string, ball, vel (its velocity), pull (the inward force), pullL.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const G = 9.8;
const M = 0.5; // kg, the ball
const V = 4; // m/s
const RAD = 1; // m
const accel = (v: number, r: number) => (v * v) / r;
const A0 = accel(V, RAD); // 16 m/s²
const F0 = M * A0; // 8 N
const num = (x: number) => Number(x.toFixed(2));

const CAR = 1000; // kg
const BEND = 50; // m
const MU = 0.8;
const GRIP = num(MU * CAR * G); // 7840 N
const VMAX = Math.sqrt(MU * G * BEND); // 19.8 m/s

// ---- Layout ----
const OX = 190;
const OY = 240;
const PX = 140; // scene units per metre
const VS = 15; // scene units per m/s (velocity arrows)
const FS = 3; // scene units per newton (the string's pull)
const BALL_R = 13;
const rad = (d: number) => (d * Math.PI) / 180;
/** Scene point at angle `d` (degrees, anticlockwise from the right) and radius `r`. */
const at = (d: number, r: number, cx = OX, cy = OY) =>
	[cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))] as const;

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent', width = 4) =>
	segment(x1, y1, x2, y2, { width, arrow: 'end', tone });

const topView = (): Entities => ({
	view: text(40, 40, 'top view', { size: 15, tone: 'muted', anchor: 'start', bold: false })
});

/** Peg, dashed path and string out to a ball at angle `d` on a circle of scene radius `r`. */
function rig(d: number, r = PX, peg = 'peg'): Entities {
	const [ex, ey] = at(d, r - BALL_R);
	const [bx, by] = at(d, r);
	return {
		path: circle(OX, OY, r, { dashed: true, tone: 'muted' }),
		string: segment(OX, OY, ex, ey, { width: 2, tone: 'muted' }),
		peg: counter(OX, OY, { r: 7, tone: 'ink' }),
		pegL: text(OX, OY + 26, peg, { size: 15, tone: 'muted', bold: false }),
		ball: counter(bx, by, { r: BALL_R, tone: 'given' })
	};
}

/** Velocity arrow for a ball at angle `d` (motion is anticlockwise), from the ball's edge. */
function velocity(d: number, r: number, v: number, tone: Tone = 'blue') {
	const [bx, by] = at(d, r);
	const dir = d + 90;
	const [sx0, sy0] = [bx + BALL_R * Math.cos(rad(dir)), by - BALL_R * Math.sin(rad(dir))];
	const L = v * VS;
	return arrow(sx0, sy0, sx0 + L * Math.cos(rad(dir)), sy0 - L * Math.sin(rad(dir)), tone, 3);
}

// ---- Steps 1 and 2 ----
function stepOne(): Entities {
	return {
		...topView(),
		...rig(0),
		vel: velocity(0, PX, V),
		velL: text(OX + PX + 12, OY - BALL_R - 30, `${V} m/s`, {
			size: 17,
			tone: 'blue',
			anchor: 'start'
		}),
		turn: arc(OX, OY, 165, 200, 240, { arrow: true, tone: 'muted' }),
		turnL: text(118, 412, 'anticlockwise', {
			size: 15,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		q1: text(590, 130, `${M} kg ball, ${RAD} m string`, { size: 20 }),
		q2: text(590, 170, `steady speed ${V} m/s`, { size: 20 }),
		q3: text(590, 240, 'Pull of the string:', { size: 20 }),
		q4: text(590, 295, '? N', { size: 44, tone: 'unknown' })
	};
}

function whichWay(revealed: boolean): Entities {
	const bx = OX + PX - BALL_R;
	const e: Entities = {
		...topView(),
		...rig(0),
		vel: velocity(0, PX, V),
		velL: text(OX + PX + 12, OY - BALL_R - 30, `${V} m/s`, {
			size: 17,
			tone: 'blue',
			anchor: 'start'
		}),
		q1: text(590, 200, 'Resultant force on the ball:', { size: 20 }),
		q2: text(590, 235, 'which way?', { size: 20, tone: revealed ? 'ink' : 'unknown' })
	};
	if (revealed) {
		e.pull = arrow(bx, OY, bx - 60, OY);
		e.pullL = text(bx - 50, OY - 20, 'resultant', { size: 16, tone: 'accent' });
		e.acc = arrow(bx, OY + 24, bx - 50, OY + 24, 'result', 3);
		e.accL = text(bx - 25, OY + 46, '$a$', { size: 17, tone: 'result' });
		e.a1 = text(590, 290, 'Towards the centre,', { size: 20, tone: 'result' });
		e.a2 = text(590, 322, 'along the string', { size: 20, tone: 'result' });
	}
	return e;
}

// ---- Steps 3 and 4: how hard, with speed and radius ----
function ballPull(v: number, r: number): Entities {
	const rs = r * PX;
	const bx = OX + rs;
	const F = M * accel(v, r);
	const L = F * FS;
	return {
		...rig(0, rs),
		vel: velocity(0, rs, v),
		velL: text(bx + 12, OY - BALL_R - Math.max((v * VS) / 2, 18), `${v} m/s`, {
			size: 17,
			tone: 'blue',
			anchor: 'start'
		}),
		pull: arrow(bx - BALL_R, OY, bx - BALL_R - L, OY),
		pullL: text(bx - BALL_R - Math.max(L, 44) / 2, OY - 18, `${num(F)} N`, {
			size: 16,
			tone: 'accent'
		})
	};
}

const vrMetrics = (v: number, r: number) => {
	const a = accel(v, r);
	return { v: `${v} m/s`, r: `${r} m`, a: `${num(a)} m/s²`, F: `${num(M * a)} N` };
};

function faster(v: number, r: number) {
	const a = num(accel(v, r));
	return {
		scene: {
			entities: {
				...topView(),
				...ballPull(v, r),
				work: panel(
					470,
					100,
					300,
					[
						`speed ${v} m/s, radius ${r} m`,
						`$a = \\dfrac{v^2}{r} = \\dfrac{${v}^2}{${r}} = ${a}\\ \\text{m/s}^2$`,
						`$F = ma = ${M} \\times ${a} = ${num(M * a)}\\ \\text{N}$`
					],
					{ title: `Ball, ${M} kg`, size: 17, highlight: 2 }
				)
			}
		},
		metrics: vrMetrics(v, r)
	};
}

// ---- Step 6: a string that breaks at 20 N ----
const BREAK = 20; // N
const V_BREAK = Math.sqrt((BREAK * RAD) / M); // 6.32 m/s

function breaking(revealed: boolean) {
	const v2 = num((BREAK * RAD) / M); // 40
	const vb = num(V_BREAK);
	const bx = OX + PX;
	const shown = revealed ? vb : V;
	const e: Entities = {
		...topView(),
		...rig(0),
		vel: velocity(0, PX, shown),
		velL: text(bx + 12, OY - BALL_R - (shown * VS) / 2, revealed ? `${vb} m/s` : '? m/s', {
			size: 17,
			tone: revealed ? 'blue' : 'unknown',
			anchor: 'start'
		}),
		pull: arrow(bx - BALL_R, OY, bx - BALL_R - BREAK * FS, OY),
		pullL: text(bx - BALL_R - (BREAK * FS) / 2, OY - 18, `${BREAK} N`, {
			size: 16,
			tone: 'accent'
		}),
		work: panel(
			470,
			70,
			300,
			[
				'$F = \\dfrac{mv^2}{r}$',
				`$${BREAK} = \\dfrac{${M} \\times v^2}{${RAD}}$`,
				revealed
					? `$v^2 = \\dfrac{${BREAK} \\times ${RAD}}{${M}} = ${v2}$`
					: '$v^2 = \\dfrac{Fr}{m} = {?}$',
				...(revealed ? [`$v = \\sqrt{${v2}} = ${vb}$ m/s`] : [])
			],
			{ title: `String breaks at ${BREAK} N`, size: 17, highlight: revealed ? 3 : 2 }
		)
	};
	return {
		scene: { entities: e },
		metrics: revealed
			? { v: `${vb} m/s`, r: `${RAD} m`, a: `${v2} m/s²`, F: `${BREAK} N` }
			: { v: '?', r: `${RAD} m`, a: '?', F: `${BREAK} N` }
	};
}

// ---- Step 5: who does the pulling ----
type Who = 'ball' | 'car' | 'moon' | 'clothes';
const WHO: Who[] = ['ball', 'car', 'moon', 'clothes'];
const PULL_LEN = 60;

function who(w: Who): Entities {
	const e: Entities = {
		...topView(),
		path: circle(OX, OY, PX, { dashed: true, tone: 'muted' }),
		work: panel(
			450,
			130,
			320,
			[
				'Ball: tension in the string',
				'Car: friction from the road',
				'Moon: Earth’s gravity',
				'Clothes: push of the drum wall'
			],
			{ title: 'What pulls it inwards?', size: 17, highlight: WHO.indexOf(w) }
		)
	};
	const inward = (x0: number, label: string, dx = 0): Entities => ({
		pull: arrow(x0, OY, x0 - PULL_LEN, OY),
		pullL: text(x0 - PULL_LEN / 2 - 12 - dx, OY - 34, label, { size: 16, tone: 'accent' })
	});
	if (w === 'ball') return { ...e, ...rig(0), ...inward(OX + PX - BALL_R, '$T$ tension') };
	if (w === 'car')
		return {
			...e,
			roadIn: arc(OX, OY, PX - 20, -40, 40, { tone: 'muted' }),
			roadOut: arc(OX, OY, PX + 20, -40, 40, { tone: 'muted' }),
			peg: counter(OX, OY, { r: 7, tone: 'ink' }),
			pegL: text(OX, OY + 26, 'centre of the bend', { size: 15, tone: 'muted', bold: false }),
			car: polygon(
				[
					OX + PX - 11,
					OY - 20,
					OX + PX + 11,
					OY - 20,
					OX + PX + 11,
					OY + 20,
					OX + PX - 11,
					OY + 20
				],
				{ tone: 'given', fill: 0.6 }
			),
			...inward(OX + PX - 11, '$F$ friction')
		};
	if (w === 'moon')
		return {
			...e,
			earth: counter(OX, OY, { r: 40, tone: 'blue' }),
			earthL: text(OX, OY + 62, 'Earth', { size: 15, tone: 'blue', bold: false }),
			moon: counter(OX + PX, OY, { r: 12, tone: 'muted' }),
			moonL: text(OX + PX, OY + 30, 'Moon', { size: 15, tone: 'muted', bold: false }),
			...inward(OX + PX - 12, '$W$ gravity')
		};
	return {
		...e,
		path: circle(OX, OY, PX, { tone: 'muted' }),
		peg: counter(OX, OY, { r: 7, tone: 'ink' }),
		pegL: text(OX, OY + 26, 'centre', { size: 15, tone: 'muted', bold: false }),
		shirt: counter(OX + PX - 20, OY, { r: 18, style: 'shirt', tone: 'teal' }),
		...inward(OX + PX - 40, '$R$ push of the wall', 30)
	};
}

// ---- Step 7: a car on a flat bend ----
const CX = 110;
const CY = 410;
const PX_BEND = 5; // scene units per metre
const RS_BEND = BEND * PX_BEND; // 250
const CAR_AT = 40; // degrees round the bend
const PER_N = 0.01; // scene units per newton
const fmtN = (n: number) =>
	n >= 10000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : `${n}`;
const texN = (n: number) => fmtN(n).replace(' ', '\\,');

function bend(v: number) {
	const need = num((CAR * v * v) / BEND);
	const skid = need > GRIP;
	const [cx, cy] = at(CAR_AT, RS_BEND, CX, CY);
	const h = CAR_AT + 90; // heading
	const t: [number, number] = [Math.cos(rad(h)), -Math.sin(rad(h))]; // along the road
	const n: [number, number] = [-Math.cos(rad(CAR_AT)), Math.sin(rad(CAR_AT))]; // towards the centre
	const corner = (a: number, b: number): [number, number] => [
		cx + a * t[0] + b * n[0],
		cy + a * t[1] + b * n[1]
	];
	const pts = [corner(20, 11), corner(20, -11), corner(-20, -11), corner(-20, 11)].flat();
	const L = Math.min(need, GRIP) * PER_N;
	const [fx, fy] = [cx + 11 * n[0], cy + 11 * n[1]];
	const [tx, ty] = [fx + L * n[0], fy + L * n[1]];
	const [rx, ry] = at(85, RS_BEND, CX, CY);
	const e: Entities = {
		roadIn: arc(CX, CY, RS_BEND - 25, 0, 90, { tone: 'muted' }),
		roadOut: arc(CX, CY, RS_BEND + 25, 0, 90, { tone: 'muted' }),
		peg: counter(CX, CY, { r: 6, tone: 'ink' }),
		pegL: text(CX + 14, CY - 6, 'centre of the bend', {
			size: 15,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		radius: segment(CX, CY, rx, ry, { width: 2, dashed: true, tone: 'muted' }),
		radiusL: text((CX + rx) / 2 - 12, (CY + ry) / 2, `$r$ = ${BEND} m`, {
			size: 16,
			anchor: 'end'
		}),
		car: polygon(pts, { tone: 'given', fill: 0.6 }),
		speedL: text(cx + 40 * -n[0], cy + 40 * -n[1] - 8, `${v} m/s`, {
			size: 17,
			tone: 'blue',
			anchor: 'start'
		}),
		pull: arrow(fx, fy, tx, ty, skid ? 'error' : 'accent'),
		pullL: text(tx - 8, ty + 20, `$F$ = ${fmtN(Math.min(need, GRIP))} N`, {
			size: 16,
			tone: skid ? 'error' : 'accent',
			anchor: 'end'
		}),
		work: panel(
			440,
			80,
			340,
			[
				`needed: $F = \\dfrac{mv^2}{r} = ${texN(need)}\\ \\text{N}$`,
				`grip limit: $\\mu mg = ${GRIP}$ N`,
				skid
					? `${fmtN(need)} N > ${GRIP} N: it skids`
					: `${fmtN(need)} N < ${GRIP} N: it holds the bend`
			],
			{ title: `Car ${CAR} kg, bend ${BEND} m`, size: 16, highlight: 2 }
		)
	};
	if (skid) {
		const [sx0, sy0] = corner(20, 0);
		e.skid = segment(sx0, sy0, sx0 + 150 * t[0], sy0 + 150 * t[1], {
			width: 2.5,
			dashed: true,
			tone: 'error'
		});
		e.skidL = text(sx0 + 150 * t[0], sy0 + 150 * t[1] - 18, 'skids off the road', {
			size: 16,
			tone: 'error'
		});
	}
	return {
		scene: { entities: e },
		metrics: {
			v: `${v} m/s`,
			r: `${BEND} m`,
			a: `${num((v * v) / BEND)} m/s²`,
			F: `${fmtN(need)} N${skid ? ', skids' : ''}`
		}
	};
}

const START = { v: `${V} m/s`, r: `${RAD} m`, a: '?', F: '?' };
const SOLVED = vrMetrics(V, RAD);

const lesson: LessonInput = {
	id: 'centripetal-force',
	title: 'Centripetal force: what keeps it turning',
	summary:
		'A ball whirls round on a string at a steady speed. Why does it need a force at all, and what happens the moment the string snaps?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['circular-motion', 'newtons-second-law'],
	metrics: [
		{ key: 'v', label: 'Speed' },
		{ key: 'r', label: 'Radius' },
		{ key: 'a', label: 'Acceleration' },
		{ key: 'F', label: 'Inward force' }
	],
	goals: [
		{
			text: 'Explain why something going round needs a resultant force towards the centre',
			step: 2
		},
		{ text: 'Work out the centripetal force $F = mv^2/r$', step: 3 },
		{ text: 'Predict how the force changes with speed and radius', step: 4 },
		{
			text: 'Name the real force that does the pulling: tension, friction, gravity or a push',
			step: 5
		},
		{ text: 'Find the fastest speed a string or a road’s grip allows', step: 7 }
	],
	steps: [
		{
			short: 'A ball on a string',
			chapter: 'problem',
			title: 'The speed never changes. Why does it need a pull?',
			body: [
				'A 0.5 kg ball is tied to a peg by a 1 m string, and slides round and round on a smooth table. It goes at a <b>steady 4 m/s</b>, never faster, never slower.',
				'If the speed never changes, does the ball need a force at all? <b>How hard must the string pull?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You are looking down on the table from above. The ball goes round anticlockwise (counter-clockwise).'
			},
			changes: ['+ ball, string and peg (top view)', '+ velocity 4 m/s', '+ the question'],
			metrics: START,
			scene: { entities: stepOne() }
		},
		{
			short: 'Which way?',
			chapter: 'predict',
			title: 'Which way does the resultant force point?',
			body: [
				'Its weight and the table’s push cancel, so only the sideways forces matter. Which way does the resultant force on the ball point as it goes round?'
			],
			revealBody: [
				'<b>Towards the centre.</b> Newton’s second law says the resultant force points the same way as the acceleration, and in the last lesson you found that anything going round a circle accelerates towards the centre.',
				'Here the only sideways force on the ball is the string’s pull, along the string to the peg. Without it, the ball would go straight on along the tangent.'
			],
			changes: [
				'~ the question: which way?',
				'~ (after you answer) + the inward resultant and acceleration'
			],
			metrics: START,
			predict: {
				question: 'The resultant force on the ball points…',
				choices: [
					{
						text: 'forwards, along its velocity, to keep it moving',
						hint: 'On a smooth table nothing is needed to keep it moving (Newton’s first law). A forward force would speed it up.'
					},
					{
						text: 'outwards, away from the peg, to stop it falling in',
						hint: 'Then nothing would pull it in, and it would leave the circle. A string can only pull, towards the peg.'
					},
					{ text: 'towards the centre, along the string', correct: true },
					{
						text: 'nowhere: the speed is steady, so the forces balance',
						hint: 'Balanced forces mean a steady velocity: a straight line. The ball’s direction keeps changing.'
					}
				]
			},
			scene: { entities: whichWay(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: whichWay(true) },
							metrics: { ...START, a: 'to the centre', F: 'to the centre' }
						}
					: {}
		},
		{
			short: 'How hard?',
			chapter: 'derive',
			title: '$F = ma$ with $a = v^2/r$',
			body: [
				'The resultant force and the acceleration are linked by $F = ma$. From the last lesson, the acceleration towards the centre is $a = v^2/r$. Put the two together: $F = \\dfrac{mv^2}{r}$.',
				'For the ball, $a = 4^2 \\div 1 = 16$ m/s², so the string pulls with <b>$F = 0.5 \\times 16 = 8$ N</b>, towards the peg.'
			],
			callout: {
				kind: 'concept',
				text: '“Centripetal” means “centre-seeking”. The inward resultant force on anything going round a circle is called the <b>centripetal force</b>, $F = mv^2/r$.'
			},
			changes: ['− the question', '+ the string’s pull, 8 N', '+ the working'],
			metrics: SOLVED,
			scene: {
				entities: {
					...topView(),
					...ballPull(V, RAD),
					work: panel(
						450,
						60,
						330,
						[
							'second law: $F = ma$',
							'last lesson: $a = \\dfrac{v^2}{r}$',
							'so $F = \\dfrac{mv^2}{r}$',
							`$F = \\dfrac{${M} \\times ${V}^2}{${RAD}} = ${F0}\\ \\text{N}$`,
							'units: $\\text{kg} \\times \\text{m}^2/\\text{s}^2 \\div \\text{m} = \\text{N}$'
						],
						{ title: 'Centripetal force', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Faster, tighter',
			chapter: 'explore',
			title: 'Speed matters most',
			body: [
				'Drag the sliders. Speed the ball up and the string must pull much harder: <b>double the speed and the pull goes up four times</b>, because $v$ is squared.',
				'Shorten the string at the same speed and the pull grows too, because the ball has to turn more sharply. Halve the radius and the pull doubles.'
			],
			callout: {
				kind: 'tip',
				text: 'With the angular speed from the last lesson, $v = \\omega r$, the same rule reads $a = \\omega^2 r$. For this ball, $\\omega = 4$ rad/s and $4^2 \\times 1 = 16$ m/s².'
			},
			changes: ['~ the working becomes a live panel', '+ speed and radius sliders'],
			metrics: SOLVED,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Speed (m/s)', min: 1, max: 4, step: 1, value: V },
					{ key: 'r', label: 'String length (m)', min: 0.5, max: 1, step: 0.25, value: RAD }
				]
			},
			scene: faster(V, RAD).scene,
			live: (vars) => faster(Number(vars.v), Number(vars.r))
		},
		{
			short: 'Who does the pulling?',
			chapter: 'insight',
			title: 'Centripetal force is a job, not a new force',
			body: [
				'Something real must supply that inward pull. Switch between four things that go round. For the ball it is the string’s <b>tension</b>; for a car on a bend, <b>friction</b> from the road on the tyres; for the Moon, Earth’s <b>gravity</b>; for clothes in a spinning drum, the <b>push of the drum wall</b>.',
				'Centripetal force is not a new kind of force. It is the name for the job that one of these familiar forces is doing.'
			],
			callout: {
				kind: 'warn',
				text: 'Never add an extra “centripetal force” to a free-body diagram, and never an outward “centrifugal” force. In a turning car you feel thrown outwards because your body tries to go straight on; the door pushes you round.'
			},
			changes: [
				'~ the ball becomes one of four examples',
				'+ what pulls inwards',
				'+ four-way switch'
			],
			metrics: SOLVED,
			interact: {
				kind: 'toggle',
				key: 'who',
				label: 'Example',
				value: 'ball',
				options: [
					{ value: 'ball', label: 'Ball' },
					{ value: 'car', label: 'Car' },
					{ value: 'moon', label: 'Moon' },
					{ value: 'clothes', label: 'Clothes' }
				]
			},
			scene: { entities: who('ball') },
			live: (vars) => {
				const w = String(vars.who) as Who;
				return { scene: { entities: who(WHO.includes(w) ? w : 'ball') } };
			}
		},
		{
			short: 'Breaking point',
			chapter: 'technique',
			title: 'How fast before the string snaps?',
			body: [
				'A new string snaps if it is pulled with more than 20 N. Same 0.5 kg ball, same 1 m circle. The faster the ball goes, the harder the string must pull.',
				'Turn $F = mv^2/r$ round to find $v$. <b>What is the fastest the ball can go before the string snaps?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Any faster and the string breaks. Then nothing pulls the ball in, and it flies off along the tangent, as you saw in the last lesson.'
			},
			changes: ['− the four examples', '+ the ball with a 20 N pull', '+ the working, to finish'],
			metrics: breaking(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The fastest speed is … m/s.',
				answer: num(V_BREAK),
				tolerance: 0.05,
				hints: [
					{ values: [40], text: 'That is $v^2$. Take its square root.' },
					{ values: [4.47], text: 'Don’t forget the mass: $v^2 = 20 \\times 1 \\div 0.5$.' },
					{
						values: [3.16],
						text: 'Divide by the 0.5 kg, don’t multiply: $v^2 = 20 \\times 1 \\div 0.5$.'
					}
				],
				otherHint: 'Set $20 = 0.5 \\times v^2 \\div 1$, find $v^2$, then take the square root.'
			},
			scene: breaking(false).scene,
			live: ({ revealed }) => breaking(Boolean(revealed))
		},
		{
			short: 'Round the bend',
			chapter: 'technique',
			title: 'How fast can a car take a bend?',
			body: [
				'A 1000 kg car takes a flat bend of radius 50 m. The only inward force is <b>friction</b> from the road. The road pushes up with $R = mg = 9800$ N, so on a dry road ($\\mu = 0.8$) the grip limit is $0.8 \\times 9800 = 7840$ N. Drag the slider to change the speed.',
				`At the limit, $\\mu mg = mv^2/r$. The mass cancels: $v = \\sqrt{\\mu g r} = \\sqrt{0.8 \\times 9.8 \\times 50} = ${VMAX.toFixed(1)}$ m/s, about ${Math.round(VMAX * 3.6)} km/h. <b>Any faster and the car skids</b>, whether it is a small car or a heavy lorry.`
			],
			callout: {
				kind: 'tip',
				text: 'On a wet road $\\mu$ drops to about 0.4 and the safe speed falls to $\\sqrt{0.4 \\times 9.8 \\times 50} = 14$ m/s (50 km/h). That is why bends have speed signs.'
			},
			changes: [
				'− the ball',
				'+ a car on a flat bend',
				'+ needed force and grip limit',
				'+ speed slider'
			],
			metrics: bend(16).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'speed', label: 'Car’s speed (m/s)', min: 10, max: 24, step: 2, value: 16 }
				]
			},
			scene: bend(16).scene,
			live: (vars) => bend(Number(vars.speed))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Going round at a steady speed is accelerating towards the centre: $a = v^2/r$.</li><li>So it needs a resultant force towards the centre, the <b>centripetal force</b>: $F = mv^2/r$.</li><li>Double the speed and the force goes up four times. Halve the radius and it doubles.</li><li>A real force does the job: tension, friction, gravity or a push. There is no outward force.</li><li>Faster than the string or the road’s grip allows, and it flies off along the tangent.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: forces on a slope. Split the weight into two parts to see why a crate slides.'
			},
			changes: ['− the car', '+ the ball and its pull', '+ recap card'],
			metrics: SOLVED,
			scene: {
				entities: {
					...topView(),
					...ballPull(V, RAD),
					rules: panel(
						450,
						60,
						330,
						[
							'$a = \\dfrac{v^2}{r}$, towards the centre',
							'$F = \\dfrac{mv^2}{r}$, towards the centre',
							'A real force does the job',
							'No outward force',
							'Too fast: off along the tangent'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A ball goes round on a string of fixed length. If its speed is <b>tripled</b>, the pull the string must supply becomes…',
			choices: [
				{ text: '3 times as big' },
				{ text: '6 times as big' },
				{ text: '9 times as big', correct: true },
				{ text: 'the same, since the circle is the same' }
			],
			explain:
				'$F = mv^2/r$: the speed is squared, so 3 times the speed needs $3^2 = 9$ times the pull.'
		},
		{
			kind: 'number',
			question:
				'A 2 kg ball moves at 3 m/s in a circle of radius 0.5 m. How big is the centripetal force on it?',
			answer: 36,
			unit: 'N',
			explain: '$F = \\dfrac{mv^2}{r} = \\dfrac{2 \\times 3^2}{0.5} = 36$ N, towards the centre.'
		}
	]
};

export default lesson;
