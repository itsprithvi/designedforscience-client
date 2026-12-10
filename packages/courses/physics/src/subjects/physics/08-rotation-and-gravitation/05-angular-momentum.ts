import type { Entity } from '@dfs/engine';
import { angle, arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/05-angular-momentum.md
 * No physics kit yet: Priya (seen from above) is a circle seat, a rect of
 * shoulders, a counter head, segment arms and counter dumbbells, turned
 * together with `turn` + `origin`. Top view, 160 scene units per metre.
 * Persistent ids: seat, shoulders, head, arm0/arm1, db0/db1, spin/spinL.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const I_BODY = 0.8; // kg·m², Priya + stool
const M_DB = 2.5; // kg, each dumbbell
const R_OUT = 0.8; // m
const R_IN = 0.2; // m
const W_OUT = 1.5; // rad/s
const tidy = (n: number) => Math.round(n * 1e6) / 1e6; // drop float noise
const inertia = (r: number) => tidy(I_BODY + 2 * M_DB * r * r);
const L = tidy(inertia(R_OUT) * W_OUT); // 6.0 kg·m²/s
const omega = (r: number) => tidy(L / inertia(r));
const energy = (r: number) => 0.5 * inertia(r) * omega(r) ** 2;
const deg1s = (r: number) => (omega(r) * 180) / Math.PI; // angle turned in 1 s
const f1 = (n: number) => n.toFixed(1);
const f2 = (n: number) => n.toFixed(2);
const radps = (w: number) => `${Number(w.toFixed(2))} rad/s`;

// ---- Layout ----
const PX = 160; // scene units per metre
const CX = 220;
const CY = 220;

/** Priya seen from above, dumbbells r metres out, turned by deg. */
function priya(r: number, deg = 0, cx = CX, cy = CY): Entities {
	const t = { turn: deg, origin: [cx, cy] as [number, number] };
	// Near the chest the dumbbells sit in front of her, still r from the axis.
	const d = r * PX;
	const fwd = 26 * Math.min(1, Math.max(0, (96 - d) / 64));
	const side = Math.sqrt(d * d - fwd * fwd);
	return {
		seat: circle(cx, cy, 46, { tone: 'muted', filled: true }),
		arm0: segment(cx - 30, cy, cx - side, cy - fwd, { width: 8, tone: 'blue', ...t }),
		arm1: segment(cx + 30, cy, cx + side, cy - fwd, { width: 8, tone: 'blue', ...t }),
		shoulders: rect(cx - 38, cy - 13, 76, 26, { tone: 'blue', fill: 0.55, ...t }),
		head: counter(cx, cy, { r: 14, tone: 'given', ...t }),
		db0: counter(cx - side, cy - fwd, { r: 13, tone: 'accent', ...t }),
		db1: counter(cx + side, cy - fwd, { r: 13, tone: 'accent', ...t })
	};
}

const spin = (w: number, cx = CX, cy = CY): Entities => ({
	spin: arc(cx, cy, 165, 60, 120, { arrow: true, tone: 'teal' }),
	spinL: text(cx, cy - 188, radps(w), { size: 18, tone: 'teal' })
});

// ---- Steps 1–2 ----
function stool(revealed: boolean, question: boolean): Entities {
	const r = revealed ? R_IN : R_OUT;
	const out: Entities = {
		...priya(r),
		...spin(omega(r)),
		t1: text(590, 150, `${M_DB} kg in each hand`, { size: 18 })
	};
	if (revealed) {
		const T = (w: number) => (2 * Math.PI) / w;
		out.t2 = text(590, 200, `arms out: 1 turn in ${f1(T(W_OUT))} s`, { size: 18, tone: 'result' });
		out.t3 = text(590, 240, `arms in: 1 turn in ${f2(T(omega(R_IN)))} s`, {
			size: 18,
			tone: 'result'
		});
	} else {
		out.t2 = text(590, 200, `spinning at ${radps(W_OUT)}`, { size: 18 });
		if (question)
			out.t3 = text(590, 260, 'She pulls them in. Then?', { size: 20, tone: 'unknown' });
	}
	return out;
}

// ---- Step 3 ----
function conserve(): Entities {
	return {
		g0: counter(CX - R_OUT * PX, CY, { r: 13, tone: 'accent', alpha: 0.3 }),
		g1: counter(CX + R_OUT * PX, CY, { r: 13, tone: 'accent', alpha: 0.3 }),
		...priya(R_IN),
		...spin(omega(R_IN)),
		work: panel(
			430,
			100,
			345,
			[
				'$\\tau = I\\alpha = I\\,\\dfrac{\\Delta\\omega}{\\Delta t} = \\dfrac{\\Delta L}{\\Delta t}$',
				'angular momentum: $L = I\\omega$',
				'no torque: $L$ stays the same',
				`out: $${f1(inertia(R_OUT))} \\times ${W_OUT} = ${f1(L)}$ kg·m²/s`,
				`in: $${f1(inertia(R_IN))} \\times ${f1(omega(R_IN))} = ${f1(L)}$ kg·m²/s`
			],
			{ lineH: 44, size: 16, highlight: 4 }
		)
	};
}

// ---- Step 4: slide the dumbbells ----
function arms(raw: number) {
	const r = Math.round(raw * 10) / 10;
	const d = deg1s(r);
	return {
		scene: {
			entities: {
				start: segment(CX, CY, CX + 160, CY, { width: 2, dashed: true, tone: 'muted' }),
				turned: angle(CX, CY, 0, d, { r: 64, tone: 'result' }),
				...priya(r, d),
				...spin(omega(r)),
				work: panel(
					430,
					130,
					345,
					[
						`Dumbbells from the axis: ${f1(r)} m`,
						`$I = 0.8 + 5 \\times ${f1(r)}^2 = ${f2(inertia(r))}$ kg·m²`,
						`$\\omega = ${f1(L)} \\div ${f2(inertia(r))} = ${f2(omega(r))}$ rad/s`,
						`turns ${Math.round(d)}° each second`
					],
					{ lineH: 38, size: 16, highlight: 2 }
				)
			}
		},
		metrics: {
			I: `${f2(inertia(r))} kg·m²`,
			w: `${f2(omega(r))} rad/s`,
			L: `${f1(L)} kg·m²/s`,
			E: '?'
		}
	};
}

// ---- Step 5: energy ----
const EPX = 15; // units per joule
function energyBars(): Entities {
	const eo = energy(R_OUT);
	const ei = energy(R_IN);
	return {
		...priya(R_IN),
		...spin(omega(R_IN)),
		eoL: text(430, 82, `arms out: ${f1(eo)} J`, { size: 16, tone: 'blue', anchor: 'start' }),
		eo: rect(430, 94, eo * EPX, 24, { tone: 'blue', fill: 0.6 }),
		eiL: text(430, 146, `arms in: ${Math.round(ei)} J`, {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		ei: rect(430, 158, ei * EPX, 24, { tone: 'accent', fill: 0.6 }),
		work: panel(
			430,
			210,
			345,
			[
				'each bit: $\\tfrac12 m v^2 = \\tfrac12 m (\\omega r)^2$',
				'all together: $E = \\tfrac12 I\\omega^2$',
				`out: $\\tfrac12 \\times ${f1(inertia(R_OUT))} \\times ${W_OUT}^2 = ${f1(eo)}$ J`,
				`in: $\\tfrac12 \\times ${f1(inertia(R_IN))} \\times ${omega(R_IN)}^2 = ${Math.round(ei)}$ J`
			],
			{ lineH: 42, size: 16, highlight: 3 }
		)
	};
}

// ---- Step 6: a ball on a string ----
const M_BALL = 0.2; // kg
const R_BALL = 0.6; // m
const V_BALL = 2; // m/s
const L_BALL = tidy(M_BALL * V_BALL * R_BALL); // 0.24
const BPX = 250; // units per metre
const VS = 20; // units per m/s
const TX = 230;
const TY = 220;

function ball(pulled: boolean) {
	const r = pulled ? R_BALL / 2 : R_BALL;
	const v = tidy(L_BALL / (M_BALL * r));
	const I = M_BALL * r * r;
	const w = v / r;
	const bx = TX + r * BPX;
	const vlen = v * VS;
	return {
		scene: {
			entities: {
				path: circle(TX, TY, r * BPX, { tone: 'muted', dashed: true }),
				string: segment(TX, TY, bx, TY, { width: 2, tone: 'ink' }),
				tube: counter(TX, TY, { r: 10, tone: 'muted' }),
				rL: text(TX + (r * BPX) / 2, TY - 16, `${f1(r)} m`, { size: 15 }),
				ball: counter(bx, TY, { r: 14, tone: 'accent' }),
				ballL: text(bx + 22, TY + 26, `${M_BALL} kg`, { size: 15, anchor: 'start' }),
				vel: segment(bx, TY - 18, bx, TY - 18 - vlen, { width: 3.5, arrow: 'end', tone: 'teal' }),
				velL: text(bx + 12, TY - 18 - vlen / 2, `${v} m/s`, {
					size: 16,
					tone: 'teal',
					anchor: 'start'
				}),
				work: panel(
					450,
					140,
					325,
					[
						'$L = I\\omega = m r^2 \\times \\dfrac{v}{r} = m v r$',
						`0.6 m: $L = ${M_BALL} \\times ${V_BALL} \\times ${R_BALL} = ${L_BALL.toFixed(2)}$`,
						`0.3 m: $v = \\dfrac{${L_BALL.toFixed(2)}}{${M_BALL} \\times 0.3} = ${tidy(L_BALL / (M_BALL * 0.3))}$ m/s`
					],
					{ title: '$L$ in kg·m²/s', lineH: 44, size: 16, highlight: pulled ? 2 : 1 }
				)
			}
		},
		metrics: {
			I: `${I.toFixed(3)} kg·m²`,
			w: `${pulled ? f1(w) : f2(w)} rad/s`,
			L: `${L_BALL.toFixed(2)} kg·m²/s`,
			E: `${f2(0.5 * M_BALL * v * v)} J`
		}
	};
}

// ---- Step 7: direction ----
const EX = 240;
const EY = 280;
const ERX = 130;
const ERY = 38;
const ePt = (tDeg: number): [number, number] => [
	EX + ERX * Math.cos((tDeg * Math.PI) / 180),
	EY + ERY * Math.sin((tDeg * Math.PI) / 180)
];

function direction(anti: boolean) {
	const ring: number[] = [];
	for (let i = 0; i < 24; i++) ring.push(...ePt(i * 15));
	// Seen from above, anticlockwise means the front edge moves right (t falls).
	const ts = anti ? [75, 65, 55, 45, 38] : [25, 35, 45, 55, 62];
	const edge = ts.flatMap(ePt);
	const [hx0, hy0] = ePt(ts[ts.length - 1]!);
	const [hx1, hy1] = ePt(anti ? 30 : 70);
	const tip = anti ? 90 : 420;
	return {
		scene: {
			entities: {
				wheel: polygon(ring, { tone: 'blue', fill: 0.25 }),
				hub: counter(EX, EY, { r: 7, tone: 'ink' }),
				edge: polygon(edge, { open: true, tone: 'accent', width: 3 }),
				edgeH: segment(hx0, hy0, hx1, hy1, { width: 3, arrow: 'end', tone: 'accent' }),
				Lv: segment(EX, EY, EX, tip, { width: 5, arrow: 'end', tone: 'result' }),
				LvL: text(EX + 16, anti ? 120 : 395, '$L$', { size: 22, tone: 'result', anchor: 'start' }),
				h1: text(580, 160, 'Curl your right-hand fingers', { size: 18 }),
				h2: text(580, 195, 'the way it turns:', { size: 18 }),
				h3: text(580, 240, 'your thumb points along $L$', { size: 18, tone: 'result' })
			}
		},
		metrics: {
			I: `${f1(inertia(R_IN))} kg·m²`,
			w: `${f1(omega(R_IN))} rad/s`,
			L: `${f1(L)} kg·m²/s, ${anti ? 'up' : 'down'}`,
			E: `${Math.round(energy(R_IN))} J`
		}
	};
}

// ---- Step 8 ----
function recap(): Entities {
	return {
		...priya(R_IN, 0, 200, 230),
		...spin(omega(R_IN), 200, 230),
		rules: panel(
			400,
			110,
			375,
			[
				'$L = I\\omega$; one mass: $L = mvr$',
				'No outside torque: $I_1\\omega_1 = I_2\\omega_2$',
				'Smaller $I$, faster spin',
				'Spin energy $\\tfrac12 I\\omega^2$ can change',
				'$L$ points along the axis'
			],
			{ title: 'Rules', lineH: 38, size: 17 }
		)
	};
}

const IN_METRICS = {
	I: `${f1(inertia(R_IN))} kg·m²`,
	w: `${f1(omega(R_IN))} rad/s`,
	L: `${f1(L)} kg·m²/s`
};

const lesson: LessonInput = {
	id: 'angular-momentum',
	title: 'Angular momentum: the spinning skater',
	summary:
		'Priya spins slowly on a stool with dumbbells held out. Nobody touches her, yet when she pulls them in she whirls four times faster. Where does the spin come from?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['moment-of-inertia', 'momentum'],
	metrics: [
		{ key: 'I', label: 'Moment of inertia' },
		{ key: 'w', label: 'Spin rate' },
		{ key: 'L', label: 'Angular momentum' },
		{ key: 'E', label: 'Spin energy' }
	],
	goals: [
		{ text: 'See that pulling mass inwards makes a free spinner turn faster', step: 2 },
		{
			text: 'Define angular momentum $L = I\\omega$ and show it stays the same with no outside torque',
			step: 3
		},
		{ text: 'Use $I_1\\omega_1 = I_2\\omega_2$ to find a new spin rate', step: 4 },
		{
			text: 'See that spin energy, $\\tfrac12 I\\omega^2$, is not conserved when you pull in',
			step: 5
		},
		{ text: 'Use $L = mvr$ for a single mass, and the right-hand rule for its direction', step: 7 }
	],
	steps: [
		{
			short: 'A spinning stool',
			chapter: 'problem',
			title: 'What happens when Priya pulls the dumbbells in?',
			body: [
				'Priya sits on a stool that spins freely. She holds a 2.5 kg dumbbell in each hand, arms stretched out, and a friend gives her a gentle spin: <b>1.5 rad/s</b>, about one turn every 4 s.',
				'Then she pulls both dumbbells in to her chest. Nobody touches her, and we ignore friction in the stool.'
			],
			callout: {
				kind: 'concept',
				text: 'With her arms out, Priya, the stool and the dumbbells have a moment of inertia of 4.0 kg·m² about the stool’s axis.'
			},
			changes: [
				'+ Priya on a spinning stool, seen from above',
				'+ dumbbells at arm’s length',
				'+ the question'
			],
			metrics: { I: '4.0 kg·m²', w: '1.5 rad/s', L: '?', E: '?' },
			scene: { entities: stool(false, true) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Faster, slower or the same?',
			body: [
				'No one pushes or brakes Priya. When she pulls the dumbbells in, what happens to her spin?'
			],
			revealBody: [
				'<b>She spins four times faster</b>: 6 rad/s, almost a whole turn every second. Push the dumbbells back out and she slows to 1.5 rad/s again.',
				'Skaters and kathak dancers use exactly this: arms out to start a spin, arms in to whirl.'
			],
			changes: [
				'− the question',
				'~ (after you answer) the dumbbells come in and the spin speeds up'
			],
			metrics: { I: '4.0 kg·m²', w: '1.5 rad/s', L: '?', E: '?' },
			predict: {
				question: 'When Priya pulls the dumbbells in, she…',
				choices: [
					{
						text: 'keeps spinning at 1.5 rad/s: nobody pushed her',
						hint: 'True, no one twisted her. But her moment of inertia changed, and something else has to stay the same.'
					},
					{
						text: 'slows down: pulling in uses up her spin',
						hint: 'Pulling in doesn’t act like a brake. Think of a skater pulling in her arms at the end of a spin.'
					},
					{ text: 'spins faster', correct: true }
				]
			},
			scene: { entities: stool(false, false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: stool(true, false) },
							metrics: { I: '1.0 kg·m²', w: '6.0 rad/s', L: '?', E: '?' }
						}
					: {}
		},
		{
			short: 'Angular momentum',
			chapter: 'derive',
			title: '$L = I\\omega$ stays the same',
			body: [
				'From $\\tau = I\\alpha$: torque = $I \\times$ (change in $\\omega$) ÷ time = change in $I\\omega$ ÷ time. The quantity $L = I\\omega$ is called <b>angular momentum</b>, in kg·m²/s. It is the turning partner of momentum, $p = mv$.',
				'No outside torque, no change in $L$. Arms out: $4.0 \\times 1.5 = 6.0$ kg·m²/s. Arms in, $I$ drops to 1.0 kg·m², so $\\omega$ must rise to 6.0 rad/s: <b>$I_1\\omega_1 = I_2\\omega_2$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Her arms pull on the dumbbells and the dumbbells pull back. These are inside forces: they can move mass around but can’t change the total $L$, just as the forces inside a collision can’t change the total momentum.'
			},
			changes: ['+ faint dumbbells where they were', '+ working: $L = I\\omega$'],
			metrics: { ...IN_METRICS, E: '?' },
			scene: { entities: conserve() }
		},
		{
			short: 'Arms in and out',
			chapter: 'explore',
			title: 'Smaller $I$, faster spin',
			body: [
				'Drag the slider to move the dumbbells. Her body and the stool give 0.8 kg·m²; each 2.5 kg dumbbell adds $m r^2$, so $I = 0.8 + 5r^2$.',
				'$L$ stays 6.0 kg·m²/s, so $\\omega = 6.0 \\div I$. Halve the distance from 0.8 m to 0.4 m and $\\omega$ rises from 1.5 to 3.75 rad/s. <b>Whenever $I$ shrinks, $\\omega$ grows</b> to keep $I\\omega$ the same.'
			],
			changes: ['− faint dumbbells', '~ dumbbells at the slider’s distance', '+ distance slider'],
			metrics: arms(R_OUT).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'r',
						label: 'Dumbbells from the axis (m)',
						min: R_IN,
						max: R_OUT,
						step: 0.1,
						value: R_OUT
					}
				]
			},
			scene: arms(R_OUT).scene,
			live: (v) => arms(Number(v.r))
		},
		{
			short: 'Where energy comes from',
			chapter: 'insight',
			title: 'Same $L$, but more energy',
			body: [
				'Each bit of a spinner has kinetic energy $\\tfrac12 mv^2$ with $v = \\omega r$. Adding them up gives the spin energy $E = \\tfrac12 I\\omega^2$.',
				'Arms out: $\\tfrac12 \\times 4.0 \\times 1.5^2 = 4.5$ J. Arms in: $\\tfrac12 \\times 1.0 \\times 6^2 = 18$ J. <b>The energy grew by 13.5 J</b>. It came from her arms: the dumbbells tend to fly outwards, and she has to pull hard to bring them in.'
			],
			callout: {
				kind: 'warn',
				text: 'Angular momentum is conserved here; spin energy is not. Don’t use $\\tfrac12 I\\omega^2$ to find her new spin rate; use $I_1\\omega_1 = I_2\\omega_2$.'
			},
			changes: [
				'− slider',
				'+ energy bars: 4.5 J and 18 J',
				'+ working: $E = \\tfrac12 I\\omega^2$'
			],
			metrics: { ...IN_METRICS, E: `${Math.round(energy(R_IN))} J (was ${f1(energy(R_OUT))} J)` },
			scene: { entities: energyBars() }
		},
		{
			short: 'One small mass',
			chapter: 'derive',
			title: 'For a single mass, $L = mvr$',
			body: [
				'A 0.2 kg ball whirls round on a string that runs down through a tube, at 2 m/s on a 0.6 m circle. For one small mass, $I = m r^2$ and $\\omega = v \\div r$, so $L = m r^2 \\times v \\div r$, which is <b>$L = mvr$</b>.',
				'Pull the string down through the tube to halve the radius. $L$ stays 0.24 kg·m²/s, so $m v r$ must too: the ball speeds up to <b>4 m/s</b>.'
			],
			callout: {
				kind: 'next',
				text: 'The Sun pulls a planet along the line to its centre, so it gives no torque. A planet’s $mvr$ stays fixed, so it moves fastest when it is nearest the Sun. That is Kepler’s second law, later in this module.'
			},
			changes: [
				'− Priya',
				'+ ball on a string through a tube',
				'+ toggle: string long or pulled in'
			],
			metrics: ball(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'string',
				label: 'String',
				value: 'long',
				options: [
					{ value: 'long', label: '0.6 m' },
					{ value: 'in', label: 'pulled in to 0.3 m' }
				]
			},
			scene: ball(false).scene,
			live: (v) => ball(String(v.string) === 'in')
		},
		{
			short: 'Which way?',
			chapter: 'insight',
			title: 'Angular momentum points along the axis',
			body: [
				'Like momentum, angular momentum has a direction. Curl the fingers of your right hand the way the wheel turns; your thumb points along the axle. That is the direction of $L$. Switch the spin and $L$ flips.',
				'For a single mass, $\\vec L = \\vec r \\times \\vec p$: the cross product (a way of multiplying two arrows that gives an arrow at right angles to both) uses the same right-hand rule.'
			],
			callout: {
				kind: 'insight',
				text: 'Changing the direction of $L$ needs a torque too. That is why a spinning top stays up, and a rolling bicycle wheel is hard to tip over.'
			},
			changes: [
				'− ball and tube',
				'+ wheel seen from above at a slant',
				'+ $L$ arrow along the axle',
				'+ toggle: which way it turns'
			],
			metrics: direction(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Turning, seen from above',
				value: 'anti',
				options: [
					{ value: 'anti', label: 'anticlockwise' },
					{ value: 'clock', label: 'clockwise' }
				]
			},
			scene: direction(true).scene,
			live: (v) => direction(String(v.dir) !== 'clock')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Angular momentum: $L = I\\omega$, in kg·m²/s; for one small mass, $L = mvr$.</li><li>With no outside torque, $L$ stays the same: $I_1\\omega_1 = I_2\\omega_2$.</li><li>Pull mass in, $I$ falls and $\\omega$ rises: Priya went from 1.5 to 6 rad/s.</li><li>Spin energy $\\tfrac12 I\\omega^2$ is not conserved: it rose from 4.5 J to 18 J.</li><li>$L$ points along the axis, by the right-hand rule.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a wheel that spins and moves at once. Which rolls down a slope fastest: a ring, a disc or a ball?'
			},
			changes: ['− wheel', '+ Priya', '+ recap card'],
			metrics: { ...IN_METRICS, E: `${Math.round(energy(R_IN))} J` },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A spinning skater pulls her arms in and spins faster. What happens to her spin energy $\\tfrac12 I\\omega^2$?',
			choices: [
				{ text: 'It stays the same, because $L$ stays the same' },
				{ text: 'It increases, from the work her arms do pulling in', correct: true },
				{ text: 'It decreases, because $I$ gets smaller' },
				{ text: 'It drops to zero' }
			],
			explain:
				'$L = I\\omega$ is kept, but $\\tfrac12 I\\omega^2 = \\tfrac12 L\\omega$ grows as $\\omega$ grows. Her muscles supply the extra energy.'
		},
		{
			kind: 'number',
			question:
				'A skater spins at 2 rad/s with $I = 3$ kg·m². She pulls her arms in so that $I = 1.5$ kg·m². What is her new angular velocity?',
			answer: 4,
			unit: 'rad/s',
			explain:
				'$I_1\\omega_1 = I_2\\omega_2$: $3 \\times 2 = 1.5 \\times \\omega$, so $\\omega = 4$ rad/s.'
		}
	]
};

export default lesson;
