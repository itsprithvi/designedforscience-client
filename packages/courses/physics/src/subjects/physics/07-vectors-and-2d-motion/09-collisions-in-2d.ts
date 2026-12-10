import type { Entity } from '@dfs/engine';
import { angle, arc, circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/09-collisions-in-2d.md
 * No physics kit yet: balls are filled circles (ids cue, red, kept from
 * step 1 to the recap so they slide), the pool table and roads are rects,
 * velocities and momenta are segment arrows in scene units. The momentum
 * triangle (ids triB, triR, triC) is drawn at 450 units per kg·m/s from O.
 *
 * Numbers: equal balls 0.16 kg, cue 3 m/s: p = 0.48 kg·m/s, KE = 0.72 J.
 * Head-on: elastic 0 / 3 m/s; partly 0.75 / 2.25 (0.45 J); stuck 1.5 (0.36 J).
 * Glancing, red at θ: red 3cosθ, cue 3sinθ at 90° − θ the other side.
 * Junction: 1000 kg × 15 east, 1500 kg × 10 north → 21 213 kg·m/s, 8.49 m/s.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const M = 0.16; // kg, each ball
const U = 3; // m/s
const P0 = M * U; // 0.48 kg·m/s
const KE0 = 0.5 * M * U * U; // 0.72 J
const rad = (d: number) => (d * Math.PI) / 180;
const r2 = (v: number) => Number(v.toFixed(2));
const kgms = (v: number) => `${r2(v)} kg·m/s`;
const J = (v: number) => `${r2(v)} J`;
/** Thousands with a thin space, as in the text: 21 213. */
const big = (v: number) => Math.round(v).toLocaleString('en-US').replace(/,/g, ' ');
/** The same inside KaTeX, where a plain space is ignored. */
const bigM = (v: number) => big(v).replace(/ /g, '\\,');

const CAR_A = { m: 1000, v: 15 };
const CAR_B = { m: 1500, v: 10 };
const PX_J = CAR_A.m * CAR_A.v; // 15 000
const PY_J = CAR_B.m * CAR_B.v; // 15 000
const P_J = Math.hypot(PX_J, PY_J); // 21 213
const M_J = CAR_A.m + CAR_B.m; // 2500
const V_J = P_J / M_J; // 8.49 m/s
const KE_J0 = 0.5 * CAR_A.m * CAR_A.v ** 2 + 0.5 * CAR_B.m * CAR_B.v ** 2; // 187 500 J
const KE_J1 = 0.5 * M_J * V_J ** 2; // 90 000 J

// ---- Pool table, seen from above ----
const R = 14; // ball radius
const PX = 230; // cue ball at impact
const PY = 250;
const VS = 50; // scene units per m/s
const redAt = (t: number) =>
	[PX + 2 * R * Math.cos(rad(t)), PY - 2 * R * Math.sin(rad(t))] as const;

const table = (): Entities => ({
	table: rect(40, 60, 450, 340, { tone: 'teal', fill: 0.12 })
});
const cueBall = (x: number, y: number, r = R) => circle(x, y, r, { filled: true });
const redBall = (x: number, y: number, r = R) => circle(x, y, r, { filled: true, tone: 'error' });
const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: 'ink' | 'error' | 'result' = 'ink',
	dashed = false
) => segment(x1, y1, x2, y2, { width: 3, arrow: 'end', tone, dashed });

/** The table after a glancing hit with the red at `t` degrees. */
function afterHit(t: number): Entities {
	const [qx, qy] = redAt(t);
	const vr = U * Math.cos(rad(t));
	const vc = U * Math.sin(rad(t));
	const rx = qx + VS * vr * Math.cos(rad(t));
	const ry = qy - VS * vr * Math.sin(rad(t));
	const e: Entities = {
		...table(),
		ghost: circle(100, PY, R, { filled: true, alpha: 0.35 }),
		ghostV: segment(118, PY, 190, PY, { width: 3, arrow: 'end', alpha: 0.35 }),
		ghostL: text(154, PY - 22, `${U} m/s`, { size: 15, tone: 'muted' }),
		cue: cueBall(PX, PY),
		red: redBall(qx, qy),
		redV: arrow(qx, qy, rx, ry, 'error'),
		redL: text(rx + 10, ry - 12, `${r2(vr)} m/s`, { size: 15, tone: 'error', anchor: 'start' })
	};
	if (vc > 1e-9) {
		const cx = PX + VS * vc * Math.sin(rad(t));
		const cy = PY + VS * vc * Math.cos(rad(t));
		e.cueV = arrow(PX, PY, cx, cy);
		e.cueL = text(cx + 10, cy + 16, `${r2(vc)} m/s`, { size: 15, anchor: 'start' });
	} else {
		e.cueL = text(PX, PY + 34, 'stops', { size: 15 });
	}
	return e;
}

// ---- Momentum triangle ----
const OX = 520;
const OY = 200;
const TS = 450; // scene units per kg·m/s
const HYP = TS * P0; // 216

function triangle(t: number, velocities = false): Entities {
	const pr = M * U * Math.cos(rad(t));
	const tx = OX + TS * pr * Math.cos(rad(t));
	const ty = OY - TS * pr * Math.sin(rad(t));
	const ex = OX + HYP;
	const e: Entities = {
		triB: arrow(OX, OY, ex, OY, 'result', true),
		triBL: text(OX + HYP / 2, OY + 22, velocities ? '$u$ = 3 m/s' : `before: ${r2(P0)}`, {
			size: 15,
			tone: 'result'
		})
	};
	if (pr > 1e-9 && t > 0) {
		e.triR = arrow(OX, OY, tx, ty, 'error');
		// Outward normal of each side, for its label.
		const mrx = (OX + tx) / 2 - 14 * Math.sin(rad(t));
		const mry = (OY + ty) / 2 - 14 * Math.cos(rad(t));
		e.triRL = text(mrx, mry, velocities ? '$v_1$' : 'red', {
			size: 15,
			tone: 'error',
			anchor: 'end'
		});
		e.triC = arrow(tx, ty, ex, OY);
		const mcx = (tx + ex) / 2 + 12 * Math.cos(rad(t));
		const mcy = (ty + OY) / 2 - 12 * Math.sin(rad(t));
		e.triCL = text(mcx, mcy, velocities ? '$v_2$' : 'cue', { size: 15, anchor: 'start' });
		if (velocities) e.triAng = angle(tx, ty, t + 180, t + 270, { r: 14, tone: 'accent' });
	} else {
		e.triR = arrow(OX, OY, ex, OY, 'error');
	}
	return e;
}

// ---- Step 2: head-on ----
const TRACK = 300;
function headOn(revealed: boolean): Entities {
	const cy = TRACK - 22;
	const cx = revealed ? 376 : 200;
	const rx = revealed ? 620 : 420;
	const e: Entities = {
		track: segment(40, TRACK, 760, TRACK, { width: 4, tone: 'muted' }),
		cue: cueBall(cx, cy, 22),
		cueT: text(cx, cy, 'cue', { size: 14 }),
		red: redBall(rx, cy, 22),
		redT: text(rx, cy, 'red', { size: 14 }),
		cueS: text(cx, cy - 40, revealed ? 'stopped' : `${U} m/s →`, { size: 17 }),
		redS: text(rx, cy - 40, revealed ? `${U} m/s →` : 'still', {
			size: 17,
			tone: revealed ? 'result' : 'ink'
		})
	};
	if (revealed)
		e.check = panel(
			90,
			50,
			620,
			[
				`momentum: $0.16 \\times 3 = ${r2(P0)}$ kg·m/s, before and after`,
				`kinetic energy: $\\tfrac12 \\times 0.16 \\times 3^2 = ${r2(KE0)}$ J, before and after`
			],
			{ title: 'Both are kept', size: 17 }
		);
	else e.q = text(400, 90, 'Head-on. What happens next?', { size: 24, tone: 'unknown' });
	return e;
}

// ---- Step 3: three kinds ----
type Kind = 'elastic' | 'inelastic' | 'sticky';
const KINDS: Record<Kind, { name: string; e: number }> = {
	elastic: { name: 'Elastic', e: 1 },
	inelastic: { name: 'Inelastic', e: 0.5 },
	sticky: { name: 'Perfectly inelastic', e: 0 }
};
const speed = (v: number) => (v < 1e-9 ? 'stopped' : `${r2(v)} m/s →`);

function kinds(k: Kind) {
	const { name, e: bounce } = KINDS[k];
	const vc = ((1 - bounce) / 2) * U;
	const vr = ((1 + bounce) / 2) * U;
	const ke = 0.5 * M * (vc * vc + vr * vr);
	const cx = 256 + 60 * vc;
	const rx = 300 + 60 * vr;
	const before = 170;
	const after = 340;
	const e: Entities = {
		rowB: text(40, 76, 'before', { size: 16, tone: 'muted', anchor: 'start' }),
		trackB: segment(40, before, 520, before, { width: 4, tone: 'muted' }),
		gcue: cueBall(110, before - 22, 22),
		gcueT: text(110, before - 22, 'cue', { size: 14 }),
		gred: redBall(300, before - 22, 22),
		gredT: text(300, before - 22, 'red', { size: 14 }),
		gcueS: text(110, before - 62, `${U} m/s →`, { size: 16 }),
		gredS: text(300, before - 62, 'still', { size: 16 }),
		rowA: text(40, 246, 'after', { size: 16, tone: 'muted', anchor: 'start' }),
		track: segment(40, after, 520, after, { width: 4, tone: 'muted' }),
		cue: cueBall(cx, after - 22, 22),
		cueT: text(cx, after - 22, 'cue', { size: 14 }),
		red: redBall(rx, after - 22, 22),
		redT: text(rx, after - 22, 'red', { size: 14 }),
		card: panel(
			540,
			110,
			235,
			[`momentum: ${kgms(P0)} ✓`, `KE: ${J(KE0)} → ${J(ke)}`, `lost: ${J(KE0 - ke)}`],
			{ title: name, size: 16, highlight: 2 }
		)
	};
	if (k === 'sticky') {
		e.cueS = text((cx + rx) / 2, after - 62, `stuck: ${speed(vr)}`, { size: 16, tone: 'result' });
	} else {
		e.cueS = text(cx, after - 62, speed(vc), { size: 16 });
		e.redS = text(rx, after - 62, speed(vr), { size: 16, tone: 'result' });
	}
	return {
		scene: { entities: e },
		metrics: { p: kgms(P0), ke: J(ke), lost: J(KE0 - ke) }
	};
}

// ---- Steps 4 and 5: glancing ----
const ELASTIC = { p: kgms(P0), ke: J(KE0), lost: '0 J' };

function glancing(t: number, slider: boolean): Entities {
	const vr = U * Math.cos(rad(t));
	const vc = U * Math.sin(rad(t));
	const px = M * vr * Math.cos(rad(t));
	const cxp = M * vc * Math.sin(rad(t));
	const py = M * vr * Math.sin(rad(t));
	const lines = slider
		? t === 0
			? [`red: ${r2(vr)} m/s straight on`, 'head-on: the cue ball stops']
			: [
					`red: ${r2(vr)} m/s at ${t}°`,
					`cue: ${r2(vc)} m/s at ${90 - t}° the other side`,
					'angle between them: 90°'
				]
		: [`across: $${r2(px)} + ${r2(cxp)} = ${r2(P0)}$`, `up–down: $+${r2(py)} - ${r2(py)} = 0$`];
	return {
		...afterHit(t),
		...triangle(t),
		card: panel(515, 250, 260, lines, {
			title: slider ? 'After the hit' : 'Momentum, kg·m/s',
			size: 15,
			highlight: slider ? lines.length - 1 : 0
		})
	};
}

// ---- Step 7: the junction ----
const JS = 0.008; // scene units per kg·m/s
const JO = [540, 190] as const;

function junction(revealed: boolean) {
	const ax = JO[0] + JS * PX_J;
	const ay = JO[1] - JS * PY_J;
	const lines = [
		`east: $1000 \\times 15 = ${bigM(PX_J)}$`,
		`north: $1500 \\times 10 = ${bigM(PY_J)}$`,
		`total: $\\sqrt{${bigM(PX_J)}^2 + ${bigM(PY_J)}^2} \\approx ${bigM(P_J)}$`,
		revealed
			? `$v = ${bigM(P_J)} \\div ${M_J} \\approx ${r2(V_J)}$ m/s`
			: `wreck: ${M_J} kg, $v$ = ? m/s`
	];
	return {
		scene: {
			entities: {
				roadH: rect(40, 190, 440, 80, { tone: 'muted', fill: 0.18, width: 0 }),
				roadV: rect(220, 40, 80, 380, { tone: 'muted', fill: 0.18, width: 0 }),
				carA: rect(66, 213, 84, 34, { tone: 'accent', fill: 0.6 }),
				carAL: text(108, 230, '1000 kg', { size: 14 }),
				carAV: arrow(158, 230, 205, 230),
				carAVL: text(150, 176, `${CAR_A.v} m/s →`, { size: 15 }),
				carB: rect(243, 330, 34, 80, { tone: 'teal', fill: 0.6 }),
				carBL: text(310, 390, '1500 kg', { size: 14, anchor: 'start' }),
				carBV: arrow(260, 322, 260, 280),
				carBVL: text(310, 300, `${CAR_B.v} m/s ↑`, { size: 15, anchor: 'start' }),
				path: arrow(260, 230, 360, 130, 'result', true),
				pathL: revealed
					? text(372, 118, `${r2(V_J)} m/s`, { size: 16, tone: 'result', anchor: 'start' })
					: text(372, 118, '? m/s', { size: 16, tone: 'unknown', anchor: 'start' }),
				jA: arrow(JO[0], JO[1], ax, JO[1], 'ink'),
				jAL: text((JO[0] + ax) / 2, JO[1] + 20, big(PX_J), { size: 15 }),
				jB: arrow(ax, JO[1], ax, ay, 'ink'),
				jBL: text(ax + 10, (JO[1] + ay) / 2, big(PY_J), { size: 15, anchor: 'start' }),
				jT: arrow(JO[0], JO[1], ax, ay, 'result'),
				jTL: text((JO[0] + ax) / 2 - 12, (JO[1] + ay) / 2 - 12, big(P_J), {
					size: 15,
					tone: 'result',
					anchor: 'end'
				}),
				card: panel(498, 232, 280, lines, {
					title: 'Momentum, kg·m/s',
					size: 14,
					lineH: 30,
					highlight: revealed ? 3 : undefined
				})
			}
		},
		metrics: revealed
			? { p: `${big(P_J)} kg·m/s`, ke: `${big(KE_J1)} J`, lost: `${big(KE_J0 - KE_J1)} J` }
			: { p: `${big(P_J)} kg·m/s`, ke: '?', lost: '?' }
	};
}

// ---- Step 1 ----
function question(): Entities {
	const [qx, qy] = redAt(30);
	const ex = qx + 150 * Math.cos(rad(30));
	const ey = qy - 150 * Math.sin(rad(30));
	return {
		...table(),
		cue: cueBall(100, PY),
		cueV0: arrow(118, PY, 196, PY),
		cueV0L: text(157, PY - 22, `${U} m/s`, { size: 15 }),
		red: redBall(qx, qy),
		redRef: segment(qx + 20, qy, qx + 110, qy, { width: 1.5, dashed: true, tone: 'muted' }),
		redPath: segment(qx, qy, ex, ey, { width: 2.5, dashed: true, tone: 'error' }),
		redAng: angle(qx, qy, 0, 30, { r: 60, label: '30°', tone: 'accent' }),
		redQ: text(ex + 10, ey - 12, '? m/s', { size: 16, tone: 'unknown', anchor: 'start' }),
		cueQ: text(PX + 10, PY + 50, 'cue ball: ?', { size: 16, tone: 'unknown' }),
		q1: text(640, 150, 'The red goes off at 30°.', { size: 20 }),
		q2: text(640, 200, 'Cue ball: which way?', { size: 20, tone: 'unknown' }),
		q3: text(640, 250, 'How fast is each ball?', { size: 20, tone: 'unknown' })
	};
}

const lesson: LessonInput = {
	id: 'collisions-in-2d',
	title: 'Elastic and inelastic collisions',
	summary:
		'A cue ball clips a red ball, and the two fly apart at exactly 90°. Momentum and kinetic energy together explain why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['conservation-of-momentum', 'kinetic-energy', 'resolving-vectors'],
	metrics: [
		{ key: 'p', label: 'Total momentum' },
		{ key: 'ke', label: 'KE after' },
		{ key: 'lost', label: 'KE lost' }
	],
	goals: [
		{
			text: 'Use momentum and kinetic energy together to predict a head-on bouncy collision',
			step: 2
		},
		{ text: 'Tell elastic, inelastic and perfectly inelastic collisions apart', step: 3 },
		{ text: 'Use conservation of momentum in two directions at once', step: 4 },
		{ text: 'Explain why two equal balls fly apart at 90° after a glancing bouncy hit', step: 6 },
		{ text: 'Solve a crash at an angle where the two bodies stick together', step: 7 }
	],
	steps: [
		{
			short: 'A glancing shot',
			chapter: 'problem',
			title: 'Where does the cue ball go?',
			body: [
				'You hit the white cue ball at 3 m/s. It clips a still red ball off-centre. Both balls have the same mass, 0.16 kg. The red rolls off at 30° to the cue ball’s path.',
				'<b>Where does the cue ball go, and how fast does each ball move?</b> (Ignore friction with the cloth and spin.)'
			],
			changes: [
				'+ pool table, cue ball and red ball',
				'+ the red’s path at 30°',
				'+ the questions'
			],
			metrics: { p: kgms(P0), ke: '?', lost: '?' },
			scene: { entities: question() }
		},
		{
			short: 'Head-on first',
			chapter: 'predict',
			title: 'A head-on hit between equal balls',
			body: [
				'Start with the simplest case. The cue ball (0.16 kg, 3 m/s) hits the still red ball (0.16 kg) dead centre. Pool balls are hard and bouncy. What happens next?'
			],
			revealBody: [
				'The cue ball <b>stops dead</b> and the red rolls on at 3 m/s. Momentum is kept: $0.16 \\times 3 = 0.48$ kg·m/s before and after. So is the kinetic energy: 0.72 J before and after.',
				'Sharing the speed (both at 1.5 m/s) would also keep the momentum, but it would leave only 0.36 J of kinetic energy. Bouncy balls don’t throw away half their energy.'
			],
			changes: [
				'− the table',
				'+ a head-on hit, seen from the side',
				'~ (after you answer) the cue ball stops, the red rolls on'
			],
			metrics: { p: kgms(P0), ke: '?', lost: '?' },
			predict: {
				question: 'After the head-on hit…',
				choices: [
					{
						text: 'both roll on together at 1.5 m/s: they share the speed',
						hint: 'That keeps the momentum, but it loses half the kinetic energy. That is what sticky balls do, not bouncy ones.'
					},
					{ text: 'the cue ball stops, and the red rolls on at 3 m/s', correct: true },
					{
						text: 'the cue ball bounces back at 3 m/s; the red stays still',
						hint: 'Then the momentum would turn from +0.48 to −0.48 kg·m/s. Something must push the red forwards.'
					},
					{
						text: 'both roll on at 3 m/s',
						hint: 'That would double the momentum and the energy, out of nowhere.'
					}
				]
			},
			scene: { entities: headOn(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: headOn(true) }, metrics: ELASTIC } : {}
		},
		{
			short: 'Bouncy or sticky',
			chapter: 'explore',
			title: 'Three kinds of collision',
			body: [
				'Switch between three balls: hard and bouncy, a bit soft, and coated in sticky putty. The hit is the same 3 m/s each time.',
				'When no kinetic energy is lost, the collision is <b>elastic</b>. When some is lost, it is <b>inelastic</b>. When the bodies stick together, the most is lost: <b>perfectly inelastic</b>. The lost energy turns into heat, sound and dents.'
			],
			callout: {
				kind: 'warn',
				text: 'Inelastic does not mean momentum is lost. The total momentum is 0.48 kg·m/s every time. Only kinetic energy can go missing.'
			},
			changes: [
				'+ before and after rows',
				'+ three kinds of collision',
				'+ momentum and energy card'
			],
			metrics: kinds('elastic').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Collision',
				value: 'elastic',
				options: [
					{ value: 'elastic', label: 'Elastic' },
					{ value: 'inelastic', label: 'Inelastic' },
					{ value: 'sticky', label: 'Perfectly inelastic' }
				]
			},
			scene: kinds('elastic').scene,
			live: (v) => {
				const k = String(v.kind);
				return kinds(k === 'inelastic' || k === 'sticky' ? k : 'elastic');
			}
		},
		{
			short: 'Momentum is a vector',
			chapter: 'derive',
			title: 'Keep the momentum in each direction',
			body: [
				'Momentum is a vector, like force. So it is kept in each direction <b>separately</b>. Before the hit: 0.48 kg·m/s across, and 0 up–down. Afterwards the two balls must add up, tip to tail, to exactly that.',
				'Filmed from above, the red moves at 2.6 m/s and the cue ball at 1.5 m/s, at 60° on the other side. Across: $0.36 + 0.12 = 0.48$. Up–down: the red’s $+0.21$ and the cue ball’s $-0.21$ cancel ✓.'
			],
			changes: [
				'− before and after rows',
				'+ the table after the 30° hit',
				'+ the momenta tip to tail',
				'+ momentum in each direction'
			],
			metrics: ELASTIC,
			scene: { entities: glancing(30, false) }
		},
		{
			short: 'Change the angle',
			chapter: 'explore',
			title: 'Try any angle',
			body: [
				'Drag the slider to change where the cue ball clips the red. A thin clip sends the red off at a big angle, slowly. A fuller hit sends it nearly straight on, fast.',
				'Whatever the angle, the two paths make <b>a right angle, 90°</b>, and the triangle of momenta always closes on the same 0.48 kg·m/s.'
			],
			callout: {
				kind: 'tip',
				text: 'Snooker players use this. After a clean hit with no spin, the cue ball leaves at right angles to the ball it struck.'
			},
			changes: ['+ slider for the red’s angle', '~ paths, triangle and card follow it'],
			metrics: ELASTIC,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'th', label: 'Red ball’s angle (°)', min: 0, max: 75, step: 15, value: 30 }
				]
			},
			scene: { entities: glancing(30, true) },
			live: (v) => ({ scene: { entities: glancing(Number(v.th), true) }, metrics: ELASTIC })
		},
		{
			short: 'Why 90°',
			chapter: 'prove',
			title: 'Why do they always split at 90°?',
			body: [
				'Divide the momenta by the mass (the same for both balls): the velocities $u = v_1 + v_2$ add tip to tail into a triangle. Kinetic energy is kept too, and after dividing by $\\tfrac12 m$ it says $u^2 = v_1^2 + v_2^2$.',
				'That is Pythagoras. A triangle whose sides obey it <b>must have a right angle</b>, between $v_1$ and $v_2$. So the speeds are $3\\cos 30° = 2.6$ m/s and $3\\sin 30° = 1.5$ m/s, and the cue ball goes off at 60° on the other side.'
			],
			changes: ['− the table', '+ velocities on the triangle', '+ the proof'],
			metrics: ELASTIC,
			scene: {
				entities: {
					...triangle(30, true),
					semi: arc(OX + HYP / 2, OY, HYP / 2, 0, 180, { dashed: true, tone: 'muted' }),
					proof: panel(
						30,
						60,
						450,
						[
							'momentum: $mu = mv_1 + mv_2$, tip to tail',
							'÷ $m$: $u = v_1 + v_2$, a triangle',
							'energy: $\\tfrac12 mu^2 = \\tfrac12 mv_1^2 + \\tfrac12 mv_2^2$',
							'÷ $\\tfrac12 m$: $u^2 = v_1^2 + v_2^2$',
							'Pythagoras: a right angle between $v_1$ and $v_2$',
							'$2.598^2 + 1.5^2 = 6.75 + 2.25 = 9 = 3^2$ ✓'
						],
						{ title: 'Equal masses, elastic', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'A junction crash',
			chapter: 'technique',
			title: 'Two cars crash and stick',
			body: [
				'A 1000 kg car going east at 15 m/s and a 1500 kg van going north at 10 m/s crash at a junction and lock together. Add the momenta tip to tail: 15 000 kg·m/s east and 15 000 kg·m/s north make about 21 213 kg·m/s, at 45°.',
				'The wreck has a mass of 2500 kg. How fast does it slide off?'
			],
			revealBody: [
				'$v = 21\\,213 \\div 2500 \\approx$ <b>8.49 m/s</b>, at 45° north of east. The kinetic energy drops from 187 500 J to 90 000 J: <b>97 500 J</b>, more than half, goes into crumpling metal, heat and sound. That is the job of a car’s crumple zones.'
			],
			changes: [
				'− the triangle and proof',
				'+ two cars at a junction',
				'+ their momenta tip to tail',
				'~ (after you answer) the wreck’s speed'
			],
			metrics: junction(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The wreck slides off at … m/s.',
				answer: r2(V_J),
				tolerance: 0.02,
				hints: [
					{
						values: [12],
						text: '30 000 ÷ 2500 adds the momenta as plain numbers, but they are at right angles.'
					},
					{ values: [12.5], text: 'That averages the two speeds. Use the momentum instead.' },
					{ values: [6], text: '15 000 ÷ 2500 is only the east part (or only the north part).' }
				],
				otherHint: 'Total momentum ÷ total mass: 21 213 ÷ 2500.'
			},
			scene: junction(false).scene,
			live: ({ revealed }) => junction(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In every collision the <b>total momentum is kept</b>, in each direction separately.</li><li><b>Elastic</b>: kinetic energy is kept too. <b>Inelastic</b>: some turns into heat, sound and dents.</li><li><b>Perfectly inelastic</b>: the bodies stick together, and the most kinetic energy is lost.</li><li>Equal balls, head-on and elastic: the first stops and the second takes its speed.</li><li>Equal balls, glancing and elastic: they fly apart at <b>90°</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: forces that turn things. Why is a door easy to push at the handle and hard to push near the hinge?'
			},
			changes: ['− the junction', '+ the pool table', '+ recap card'],
			metrics: ELASTIC,
			scene: {
				entities: {
					...afterHit(30),
					rules: panel(
						515,
						70,
						260,
						[
							'Momentum: always kept',
							'Kept in each direction',
							'Elastic: KE kept too',
							'Inelastic: some KE lost',
							'Stuck together: most KE lost',
							'Equal balls, elastic: 90°'
						],
						{ title: 'Collisions', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Two lumps of clay collide and stick together. Which statement is true?',
			choices: [
				{ text: 'Momentum and kinetic energy are both kept' },
				{ text: 'Momentum is kept, but some kinetic energy is lost', correct: true },
				{ text: 'Kinetic energy is kept, but momentum is lost' },
				{ text: 'Neither momentum nor kinetic energy is kept' }
			],
			explain:
				'Momentum is always kept in a collision. Sticking together is perfectly inelastic, so some kinetic energy turns into heat, sound and dents.'
		},
		{
			kind: 'number',
			question:
				'A 2 kg trolley moving at 3 m/s hits a still 1 kg trolley and they stick together. How fast do they move off?',
			answer: 2,
			unit: 'm/s',
			explain:
				'Momentum before: $2 \\times 3 = 6$ kg·m/s. After: $3 \\times v = 6$, so $v = 2$ m/s.'
		}
	]
};

export default lesson;
