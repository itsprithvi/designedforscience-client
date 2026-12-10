import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	point,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/07-viscosity.md
 * No physics kit yet: the ball is a filled circle with segment force arrows
 * (40 scene units per mN), the jar and plates are rects, the cloud is filled
 * circles. Persistent ids: jar, ball, fW / fU / fD (forces) and their
 * labels, cloud c0…c3, drop.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const G_ACC = 9.8;
const fmt = (v: number, dp = 2) => String(Number(v.toFixed(dp)));
const NO_AIR = Math.sqrt(2 * G_ACC * 2000); // 198 m/s
const RAIN_VT = 9; // m/s, a big raindrop

const ETA = 1.4; // Pa s, glycerine
const RHO = 7800; // steel
const SIGMA = 1260; // glycerine
/** Weight, upthrust and drag-per-cm/s (all mN) and terminal velocity (cm/s) for radius r mm. */
function ball(rMm: number) {
	const r = rMm / 1000;
	const vol = (4 / 3) * Math.PI * r ** 3;
	const W = RHO * vol * G_ACC * 1000;
	const U = SIGMA * vol * G_ACC * 1000;
	const k = 6 * Math.PI * ETA * r * 10; // mN per cm/s
	const vt = ((2 * r * r * (RHO - SIGMA) * G_ACC) / (9 * ETA)) * 100;
	return { W, U, k, vt };
}
const B2 = ball(2); // 2.56 mN, 0.41 mN, 0.528 mN per cm/s, 4.07 cm/s
const VT = Number(B2.vt.toFixed(2)); // 4.07

// ---- Steps 1–2: the raindrop ----
function rain(): Entities {
	return {
		c0: circle(110, 76, 26, { tone: 'muted', filled: true }),
		c1: circle(150, 60, 34, { tone: 'muted', filled: true }),
		c2: circle(196, 74, 26, { tone: 'muted', filled: true }),
		c3: circle(150, 86, 22, { tone: 'muted', filled: true }),
		drop: circle(150, 200, 8, { tone: 'blue', filled: true }),
		dropV: segment(150, 214, 150, 250, { arrow: 'end', width: 3, tone: 'accent' }),
		ground: segment(30, 400, 350, 400, { width: 4, tone: 'ink' }),
		hgt: segment(270, 100, 270, 400, { arrow: 'both', width: 2, tone: 'muted' }),
		hgtL: text(284, 250, '2 km', { size: 18, anchor: 'start' })
	};
}

const GT: Frame = { x: 450, y: 60, w: 300, h: 290, xmin: 0, xmax: 4, ymin: 0, ymax: 20 };
function rainGraph(revealed: boolean): Entities {
	const out: Entities = {
		...rain(),
		gt: axes(GT, { xstep: 1, ystep: 5, xlabel: 'time (s)', ylabel: 'speed (m/s)' }),
		noAir: plot(GT, [0, 0, GT.ymax / G_ACC, GT.ymax], { tone: 'muted', dashed: true, width: 2.5 }),
		noAirL: text(598, 100, 'no air', { size: 16, tone: 'muted', anchor: 'start' })
	};
	if (revealed) {
		const pts: number[] = [];
		for (let i = 0; i <= 40; i++) {
			const t = (4 * i) / 40;
			pts.push(t, RAIN_VT * Math.tanh((G_ACC * t) / RAIN_VT));
		}
		out.term = plot(GT, [0, RAIN_VT, 4, RAIN_VT], { tone: 'muted', dashed: true, width: 1.5 });
		out.real = plot(GT, pts, { tone: 'result', width: 3.5 });
		out.termL = text(748, 178, 'terminal velocity', { size: 16, tone: 'result', anchor: 'end' });
		out.termV = text(748, 202, `${RAIN_VT} m/s`, { size: 16, tone: 'result', anchor: 'end' });
	}
	return out;
}

// ---- Step 3: plates and viscosity ----
const LIQUIDS: { key: string; name: string; eta: number; tone: Tone; fill: number }[] = [
	{ key: 'water', name: 'water', eta: 0.001, tone: 'blue', fill: 0.2 },
	{ key: 'oil', name: 'sunflower oil', eta: 0.05, tone: 'teal', fill: 0.3 },
	{ key: 'glycerine', name: 'glycerine', eta: 1.4, tone: 'muted', fill: 0.35 },
	{ key: 'honey', name: 'honey', eta: 10, tone: 'accent', fill: 0.55 }
];
/** Force (N) to slide a 0.01 m² plate at 0.1 m/s over 1 mm of liquid. */
const plateForce = (eta: number) => (eta * 0.01 * 0.1) / 0.001;

function plates(key: string) {
	const i = Math.max(
		0,
		LIQUIDS.findIndex((l) => l.key === key)
	);
	const liq = LIQUIDS[i]!;
	const F = plateForce(liq.eta);
	const out: Entities = {
		liquid: rect(40, 230, 340, 100, { tone: liq.tone, fill: liq.fill, width: 0 }),
		bottom: rect(40, 330, 340, 14, { tone: 'ink', fill: 0.7, width: 2 }),
		top: rect(80, 216, 240, 14, { tone: 'ink', fill: 0.7, width: 2 }),
		pull: segment(320, 223, 390, 223, { arrow: 'end', width: 4, tone: 'accent' }),
		speedL: text(200, 194, 'moves at 0.1 m/s', { size: 16, tone: 'accent' }),
		gap: segment(400, 230, 400, 330, { arrow: 'both', width: 2, tone: 'muted' }),
		gapL: text(412, 280, '1 mm', { size: 16, anchor: 'start' }),
		fixed: text(210, 372, 'fixed plate (gap drawn much bigger)', { size: 15, tone: 'muted' }),
		tbl: table(
			480,
			90,
			[
				['liquid', 'η (Pa s)', 'force'],
				...LIQUIDS.map((l) => [l.name, String(l.eta), `${fmt(plateForce(l.eta), 3)} N`])
			],
			{ colW: [130, 80, 80], rowH: 40, header: true, size: 16, highlightRow: i + 1 }
		),
		read: text(625, 330, `$F = \\eta \\times 0.01 \\times 0.1 \\div 0.001 = ${fmt(F, 3)}$ N`, {
			size: 17
		}),
		read2: text(625, 364, 'plate 10 cm × 10 cm, gap 1 mm', { size: 15, tone: 'muted' })
	};
	[245, 270, 295, 318].forEach((y, n) => {
		const len = ((330 - y) / 100) * 110;
		out[`lay${n}`] = segment(140, y, 140 + len, y, { arrow: 'end', width: 2.5, tone: 'ink' });
	});
	return {
		scene: { entities: out },
		metrics: { eta: `${liq.eta} Pa s`, v: '0.1 m/s', drag: `${fmt(F, 3)} N`, vt: '—' }
	};
}

// ---- Steps 4–8: a steel ball in a jar of glycerine ----
const BX = 150;
const BY = 210;
const PER_MN = 40; // scene units per mN

interface JarOpts {
	/** Drag in mN; omit to hide the force arrows. */
	drag?: number;
	rMm?: number;
}
function jar(o: JarOpts = {}): Entities {
	const rMm = o.rMm ?? 2;
	const out: Entities = {
		jar: rect(70, 50, 160, 370, { tone: 'muted', fill: 0.18, width: 3 }),
		ball: circle(BX, BY, 7 * rMm, { tone: 'ink', filled: true }),
		ballL: text(150, 30, `${rMm} mm steel ball (drawn bigger)`, { size: 15 })
	};
	if (o.drag !== undefined) {
		const r = 7 * rMm;
		out.fW = segment(BX, BY + r, BX, BY + r + PER_MN * B2.W, {
			arrow: 'end',
			width: 4,
			tone: 'accent'
		});
		out.fU = segment(BX - 10, BY - r, BX - 10, BY - r - PER_MN * B2.U, {
			arrow: 'end',
			width: 4,
			tone: 'teal'
		});
		if (o.drag > 0.05)
			out.fD = segment(BX + 10, BY - r, BX + 10, BY - r - PER_MN * o.drag, {
				arrow: 'end',
				width: 4,
				tone: 'error'
			});
		out.fDL = text(242, 120, `drag ${fmt(o.drag)} mN`, {
			size: 16,
			anchor: 'start',
			tone: 'error'
		});
		out.fUL = text(242, 150, `upthrust ${fmt(B2.U)} mN`, {
			size: 16,
			anchor: 'start',
			tone: 'teal'
		});
		out.fWL = text(242, 300, `weight ${fmt(B2.W)} mN`, {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		});
	}
	return out;
}

const GF: Frame = { x: 450, y: 60, w: 300, h: 270, xmin: 0, xmax: 5, ymin: 0, ymax: 3 };
const NET0 = B2.W - B2.U; // 2.15 mN

function sinking(v: number) {
	const D = B2.k * v;
	const net = NET0 - D;
	const balanced = Math.abs(net) < 0.005;
	const state = balanced
		? 'balanced: steady speed'
		: net > 0
			? `net ${fmt(net)} mN down: speeds up`
			: `net ${fmt(-net)} mN up: slows down`;
	return {
		scene: {
			entities: {
				...jar({ drag: D }),
				gf: axes(GF, { xstep: 1, ystep: 1, xlabel: 'speed (cm/s)', ylabel: 'force (mN)' }),
				level: plot(GF, [0, NET0, 5, NET0], { tone: 'muted', dashed: true, width: 2 }),
				levelL: text(540, 120, 'weight − upthrust', { size: 15, tone: 'muted' }),
				dragLine: plot(GF, [0, 0, 5, B2.k * 5], { tone: 'error', width: 3 }),
				now: point(GF, v, D, { tone: 'error', r: 7 }),
				read: text(600, 395, `${fmt(v)} cm/s: drag ${fmt(D)} mN`, { size: 16 }),
				read2: text(600, 420, state, { size: 16, tone: balanced ? 'result' : 'ink' })
			}
		},
		metrics: {
			eta: `${ETA} Pa s`,
			v: `${fmt(v)} cm/s`,
			drag: `${fmt(D)} mN`,
			vt: balanced ? `${VT} cm/s` : '?'
		}
	};
}

const termMetrics = {
	eta: `${ETA} Pa s`,
	v: `${VT} cm/s`,
	drag: `${fmt(NET0)} mN`,
	vt: `${VT} cm/s`
};

function sizes(key: string) {
	const rMm = key === '1' ? 1 : key === '3' ? 3 : 2;
	const out: Entities = {
		...jar({ rMm }),
		rule: text(500, 350, '$v_t$ grows with $r^2$', { size: 22, tone: 'result' })
	};
	[1, 2, 3].forEach((r, i) => {
		const vt = ball(r).vt;
		const on = r === rMm;
		const y = 120 + 70 * i;
		out[`bar${i}`] = rect(300, y, 30 * vt, 28, {
			tone: on ? 'result' : 'muted',
			fill: on ? 0.6 : 0.25,
			width: 2
		});
		out[`barL${i}`] = text(310 + 30 * vt, y + 14, `${r} mm: ${fmt(vt)} cm/s`, {
			size: 16,
			anchor: 'start',
			tone: on ? 'result' : 'muted'
		});
	});
	const b = ball(rMm);
	return {
		scene: { entities: out },
		metrics: {
			eta: `${ETA} Pa s`,
			v: `${fmt(b.vt)} cm/s`,
			drag: `${fmt(b.W - b.U)} mN`,
			vt: `${fmt(b.vt)} cm/s`
		}
	};
}

// ---- Step 7: falling-ball viscometer ----
const T_FALL = 4.9; // s for 20 cm
const V_MEAS = 0.2 / T_FALL; // 0.0408 m/s
function viscometer(): Entities {
	return {
		...jar(),
		mk1: segment(70, 120, 230, 120, { width: 2, dashed: true, tone: 'ink' }),
		mk2: segment(70, 320, 230, 320, { width: 2, dashed: true, tone: 'ink' }),
		mk1L: text(242, 120, 'start', { size: 16, anchor: 'start' }),
		mk2L: text(242, 320, 'stop', { size: 16, anchor: 'start' }),
		span: segment(212, 124, 212, 316, { arrow: 'both', width: 2, tone: 'muted' }),
		spanL: text(242, 220, '20 cm', { size: 16, anchor: 'start' }),
		clock: text(320, 390, `time: ${T_FALL} s`, { size: 20, tone: 'accent' }),
		work: panel(
			400,
			60,
			370,
			[
				`$v_t = 0.20 \\div ${T_FALL} = ${fmt(V_MEAS, 4)}$ m/s`,
				'$\\eta = \\dfrac{2 r^2 (\\rho - \\sigma) g}{9 v_t}$',
				`$= \\dfrac{2 \\times 0.002^2 \\times 6540 \\times 9.8}{9 \\times ${fmt(V_MEAS, 4)}}$`,
				`$\\eta = ${fmt((2 * 0.002 ** 2 * (RHO - SIGMA) * G_ACC) / (9 * V_MEAS), 1)}$ Pa s`
			],
			{ title: 'Measuring $\\eta$', lineH: 40, size: 18, highlight: 3 }
		)
	};
}

const lesson: LessonInput = {
	id: 'viscosity',
	title: 'Viscosity and terminal velocity',
	summary:
		'With no air, a raindrop from a cloud 2 km up would land at 198 m/s. Real rain lands at about 9 m/s. Find out what stops it speeding up, and why honey pours so slowly.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['fluid-flow', 'friction'],
	metrics: [
		{ key: 'eta', label: 'Viscosity' },
		{ key: 'v', label: 'Speed' },
		{ key: 'drag', label: 'Drag' },
		{ key: 'vt', label: 'Terminal velocity' }
	],
	goals: [
		{ text: 'Explain why a falling object reaches a steady terminal velocity', step: 2 },
		{ text: 'Describe viscosity as friction between layers of a fluid', step: 3 },
		{ text: 'See that the drag on a small ball grows in step with its speed', step: 4 },
		{ text: 'Find the terminal velocity of a ball in a liquid with Stokes’ law', step: 5 },
		{ text: 'Explain why bigger balls sink faster through a liquid', step: 6 },
		{ text: 'Measure a viscosity with a falling ball', step: 7 }
	],
	steps: [
		{
			short: 'A raindrop',
			chapter: 'problem',
			title: 'How fast does a raindrop land?',
			body: [
				'A raindrop falls from a cloud 2 km up. With no air in the way, energy gives its landing speed: $v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 2000} = 198$ m/s. That is over 700 km/h.',
				'Rain that fast would hurt badly. Yet rain lands gently on your hand. <b>How fast does a real raindrop land, and why?</b>'
			],
			changes: ['+ cloud, raindrop and ground', '+ landing speeds, one unknown'],
			metrics: { eta: '—', v: '?', drag: '?', vt: '?' },
			scene: {
				entities: {
					...rain(),
					tbl: table(
						430,
						140,
						[
							['Air?', 'Landing speed'],
							['no air', `${Math.round(NO_AIR)} m/s`],
							['real air', '?']
						],
						{ colW: [150, 170], rowH: 48, header: true, size: 18 }
					)
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How does its speed change as it falls?',
			body: [
				'The drop starts from rest at the cloud. Air pushes back on it as it moves. What happens to its speed?'
			],
			revealBody: [
				'The speed grows fast, then <b>levels off</b>: about 9 m/s for a big drop. The faster the drop falls, the harder the air pushes back. Soon that push, the <b>drag</b>, equals the drop’s weight. The forces balance, so the speed stops changing.',
				'This steady speed is called the <b>terminal velocity</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'At terminal velocity gravity hasn’t switched off. The weight still pulls down; the drag balances it, so the net force is zero and the speed stays the same.'
			},
			changes: [
				'− the table',
				'+ speed–time graph with the no-air line',
				'~ (after you answer) the real drop’s curve and terminal velocity'
			],
			metrics: { eta: '—', v: '?', drag: '?', vt: '?' },
			predict: {
				question: 'As the raindrop falls, its speed…',
				choices: [
					{
						text: 'keeps growing all the way down',
						hint: 'Then it would land at 198 m/s. Air pushes back harder the faster the drop goes.'
					},
					{ text: 'grows at first, then stays steady', correct: true },
					{
						text: 'grows, then drops again near the ground',
						hint: 'The air is much the same all the way down. Once the forces balance, nothing changes them.'
					},
					{
						text: 'is steady from the moment it leaves the cloud',
						hint: 'It starts from rest, so it must speed up first. Air only pushes back once the drop is moving.'
					}
				]
			},
			scene: { entities: rainGraph(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: rainGraph(true) },
							metrics: { eta: '—', v: '?', drag: '?', vt: `${RAIN_VT} m/s` }
						}
					: {}
		},
		{
			short: 'Layers that rub',
			chapter: 'explore',
			title: 'Viscosity: friction inside a liquid',
			body: [
				'Slide a plate over a thin layer of liquid. The liquid touching the plate moves with it; the liquid at the bottom stays still. Each layer in between slides over the next one and <b>rubs</b> on it.',
				'This friction inside a fluid is called <b>viscosity</b>, $\\eta$ (eta), measured in pascal seconds (Pa s). The force to slide the plate is $F = \\dfrac{\\eta A v}{d}$: bigger plate area $A$, faster speed $v$ or thinner layer $d$ all need more force. Switch liquids: honey needs 10,000 times the force water does.'
			],
			callout: {
				kind: 'concept',
				text: 'Viscosity isn’t density. Honey is less than 1.5 times as dense as water, but about 10,000 times as viscous.'
			},
			changes: [
				'− cloud and graph',
				'+ plate sliding over a liquid',
				'+ table of viscosities',
				'+ liquid chooser'
			],
			metrics: plates('glycerine').metrics,
			interact: {
				kind: 'toggle',
				key: 'liquid',
				label: 'Liquid',
				value: 'glycerine',
				options: [
					{ value: 'water', label: 'Water' },
					{ value: 'oil', label: 'Sunflower oil' },
					{ value: 'glycerine', label: 'Glycerine' },
					{ value: 'honey', label: 'Honey' }
				]
			},
			scene: plates('glycerine').scene,
			live: (v) => plates(String(v.liquid))
		},
		{
			short: 'Drag grows with speed',
			chapter: 'explore',
			title: 'A steel ball sinking in glycerine',
			body: [
				'A steel ball 2 mm in radius sinks through glycerine. Its <b>weight</b> is 2.56 mN (millinewtons: 1 mN = 0.001 N). The liquid also pushes up with an <b>upthrust</b> of 0.41 mN, the weight of glycerine the ball pushes aside.',
				'Drag the speed. For a small, slow ball, the drag grows <b>in step with the speed</b>: 0.53 mN for every 1 cm/s. At 4.07 cm/s, drag + upthrust = weight, and the ball sinks at a steady speed. Go faster and drag wins: the ball slows back down.'
			],
			changes: [
				'− plates and table',
				'+ jar of glycerine with a steel ball and its three forces',
				'+ graph of drag against speed',
				'+ speed slider'
			],
			metrics: sinking(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'v',
						label: 'Speed (cm/s)',
						min: 0,
						max: 5,
						value: 1,
						snaps: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, VT, 4.5, 5]
					}
				]
			},
			scene: sinking(1).scene,
			live: (vars) => sinking(Math.min(5, Math.max(0, Number(vars.v))))
		},
		{
			short: 'Where the forces balance',
			chapter: 'derive',
			title: 'Stokes’ law and the terminal velocity',
			body: [
				'For a small ball moving slowly, the drag is $6\\pi\\eta r v$. This is <b>Stokes’ law</b>: drag grows with the viscosity, the radius and the speed. Here $6\\pi \\times 1.4 \\times 0.002 = 0.0528$ N per m/s, which is 0.53 mN per cm/s.',
				'Weight − upthrust is $\\tfrac43 \\pi r^3 (\\rho - \\sigma) g$, with $\\rho$ the steel’s density (7800 kg/m³) and $\\sigma$ (sigma) the glycerine’s (1260 kg/m³). Set it equal to the drag and solve for $v$: the <b>terminal velocity</b> $v_t = \\dfrac{2 r^2 (\\rho - \\sigma) g}{9 \\eta}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Stokes’ law is for small, slow balls in smooth flow. A raindrop or a skydiver is fast, and its drag grows faster than its speed, but the idea is the same: drag rises until it balances the weight.'
			},
			changes: [
				'− slider and graph',
				'~ ball at terminal velocity, forces balanced',
				'+ Stokes’ law working'
			],
			metrics: termMetrics,
			scene: {
				entities: {
					...jar({ drag: NET0 }),
					work: panel(
						412,
						70,
						358,
						[
							'drag + upthrust = weight',
							'$6\\pi\\eta r v = \\tfrac43 \\pi r^3 (\\rho - \\sigma) g$',
							'$v_t = \\dfrac{2 r^2 (\\rho - \\sigma) g}{9 \\eta}$',
							'$= \\dfrac{2 \\times 0.002^2 \\times 6540 \\times 9.8}{9 \\times 1.4}$',
							`$= ${fmt(B2.vt / 100, 4)}$ m/s $= ${VT}$ cm/s`
						],
						{ title: 'At terminal velocity', lineH: 38, size: 18, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Bigger balls',
			chapter: 'insight',
			title: 'Twice the radius, four times as fast',
			body: [
				'Switch between steel balls of radius 1, 2 and 3 mm. The terminal velocity has $r^2$ in it, so <b>twice the radius gives four times the speed</b>, and three times the radius gives nine times.',
				'Why? The weight grows with $r^3$ (the volume) but Stokes’ drag only with $r$. A bigger ball has much more weight for each bit of drag, so it must go faster before the drag catches up.'
			],
			callout: {
				kind: 'insight',
				text: 'With no fluid at all, every ball would fall together, as in free fall. It is the drag that makes size matter.'
			},
			changes: ['− the working', '+ terminal-velocity bars', '+ ball size chooser'],
			metrics: sizes('2').metrics,
			interact: {
				kind: 'toggle',
				key: 'r',
				label: 'Ball radius',
				value: '2',
				options: [
					{ value: '1', label: '1 mm' },
					{ value: '2', label: '2 mm' },
					{ value: '3', label: '3 mm' }
				]
			},
			scene: sizes('2').scene,
			live: (v) => sizes(String(v.r))
		},
		{
			short: 'Measuring viscosity',
			chapter: 'technique',
			title: 'Time a ball, find the viscosity',
			body: [
				'Turn the formula round to measure a viscosity. Let the ball reach its terminal velocity first, then time it between two marks 20 cm apart: 4.9 s.',
				'Its speed is $0.20 \\div 4.9 = 0.0408$ m/s. Solving the terminal-velocity formula for $\\eta$ gives <b>1.4 Pa s</b>. This is a <b>falling-ball viscometer</b>; factories use the same idea to check oils and syrups.'
			],
			callout: {
				kind: 'tip',
				text: 'Warm honey pours much faster than cold honey: most liquids get far less viscous as they warm up. That is why engine oils are tested at set temperatures.'
			},
			changes: ['− bars and toggle', '+ start and stop marks, stopwatch', '+ viscosity working'],
			metrics: {
				eta: `${ETA} Pa s`,
				v: `${fmt(V_MEAS * 100)} cm/s`,
				drag: `${fmt(NET0)} mN`,
				vt: `${fmt(V_MEAS * 100)} cm/s`
			},
			scene: { entities: viscometer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Viscosity</b> $\\eta$ (Pa s) is friction between the layers of a fluid.</li><li><b>Drag</b> grows with speed. For a small, slow ball it is $6\\pi\\eta r v$ (Stokes’ law).</li><li>A falling object speeds up until drag (plus upthrust) equals its weight: then it moves at its <b>terminal velocity</b>.</li><li>At terminal velocity the forces are balanced, not gone.</li><li>In a liquid, $v_t = \\dfrac{2 r^2 (\\rho - \\sigma) g}{9 \\eta}$: twice the radius, four times as fast.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the surface of a liquid behaves like a stretched skin. Surface tension, and why drops are round.'
			},
			changes: ['− marks and working', '+ recap card'],
			metrics: termMetrics,
			scene: {
				entities: {
					...jar({ drag: NET0 }),
					rules: panel(
						412,
						70,
						358,
						[
							'Viscosity $\\eta$: layers rubbing',
							'Drag grows with speed',
							'Stokes: drag $= 6\\pi\\eta r v$',
							'Balanced forces: terminal velocity',
							'$v_t \\propto r^2$: 2 × radius, 4 × speed'
						],
						{ title: 'Rules', lineH: 40, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A ball sinks through oil at its terminal velocity. Which statement is true?',
			choices: [
				{ text: 'The drag on it has dropped to zero' },
				{ text: 'It is still speeding up at 9.8 m/s²' },
				{ text: 'Drag + upthrust balance its weight, so it stops speeding up', correct: true },
				{ text: 'Its weight has dropped to zero' }
			],
			explain:
				'At terminal velocity the forces balance, so the resultant force and the acceleration are zero and the speed stays steady.'
		},
		{
			kind: 'number',
			question:
				'A steel ball of radius 1 mm sinks through glycerine at a terminal velocity of 2 cm/s. How fast will a ball of the same steel with radius 3 mm sink?',
			answer: 18,
			unit: 'cm/s',
			explain:
				'$v_t \\propto r^2$: three times the radius gives $3^2 = 9$ times the speed, $9 \\times 2 = 18$ cm/s.'
		}
	]
};

export default lesson;
