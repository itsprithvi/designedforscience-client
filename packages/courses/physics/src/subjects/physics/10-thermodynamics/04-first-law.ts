import type { Entity } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/04-first-law.md
 * No physics kit yet: the upright cylinder is an open polygon (walls and
 * floor), a gas rect whose top follows the piston, a piston rect with a load
 * rect on it, helium atoms (counters) with motion segments that grow as √T,
 * and a flame of three triangles. Energy bars are filled rects, 0.6 units per
 * joule. Persistent ids: cyl* (cylinder), gas, pst, load, at* / av* (atoms
 * and their arrows), fl* (flame), rT / rV / rP (readings), bQ / bU / bW
 * (energy bars), can* (spray can).
 *
 * Numbers (checked with python3): piston area 0.0100 m², gas at 100 kPa, so
 * the gas pushes with 1000 N. Start 30 cm = 3.0 L at 300 K: nR = 100 000 ×
 * 0.0030 ÷ 300 = 1.0 J/K. Piston free, heated to 500 K: 5.0 L (50 cm),
 * W = 1000 × 0.20 = 200 J, ΔU = 1.5 × 1.0 × 200 = 300 J, Q = 500 J. Locked:
 * 3.0 L, 167 kPa, Q = 300 J. Pushed with no heat (TV^(2/3) fixed):
 * 3.0 × 0.6^1.5 = 1.39 L (13.9 cm), 359 kPa, W = −300 J. Step 7: Q = −150 J,
 * W = −400 J, ΔU = +250 J, ΔT = 167 K → 467 K.
 */

type Entities = Record<string, Entity>;

const PX_CM = 5; // scene units per cm of gas
const FLOOR = 360; // y of the cylinder floor
const XL = 90; // left wall
const XR = 250; // right wall
const XC = (XL + XR) / 2;
const J = 0.6; // scene units per joule in the energy bars

const H_START = 30; // cm (3.0 L)
const H_FREE = 50; // cm (5.0 L)
const H_PUSHED = 3.0 * Math.pow(300 / 500, 1.5) * 10; // 13.9 cm (1.39 L)
const H_SQUEEZE = 20; // cm (step 7)

/** Atom positions as fractions of the gas (x, y) and arrow direction (degrees). */
const ATOMS: [number, number, number][] = [
	[0.2, 0.2, 25],
	[0.33, 0.45, 150],
	[0.18, 0.68, 330],
	[0.32, 0.86, 20]
];

// ── Cylinder ────────────────────────────────────────────────────────────────
interface CylOpts {
	T: number;
	/** Height of the gas in cm. */
	h: number;
	flame?: boolean;
	/** Readings to the right: V and p are strings, or omitted. */
	V?: string;
	p?: string;
	/** Dashed outline of the piston at this height (cm), with a "20 cm" arrow. */
	ghost?: number;
	/** Show the 20 cm rise arrow between 30 cm and 50 cm. */
	rise?: boolean;
	/** Up arrow on the piston: the gas's push. */
	force?: boolean;
	locked?: boolean;
	wrapped?: boolean;
	/** Push arrow on the load with this label. */
	push?: string;
	/** Heat-leak arrows out of the walls. */
	leak?: boolean;
	Ttone?: 'ink' | 'result';
}

const gasTop = (h: number) => FLOOR - PX_CM * h;

function cylinder(o: CylOpts): Entities {
	const yG = gasTop(o.h);
	const gasH = FLOOR - 3 - yG;
	const out: Entities = {
		cyl: polygon([XL, 70, XL, FLOOR, XR, FLOOR, XR, 70], { open: true, width: 5, tone: 'muted' }),
		gas: rect(XL + 4, yG, XR - XL - 8, gasH, { tone: 'blue', fill: 0.16, width: 0 }),
		pst: rect(XL + 4, yG - 14, XR - XL - 8, 14, { tone: 'accent', fill: 0.7, width: 1.5 }),
		load: rect(XC - 40, yG - 54, 80, 40, { tone: 'muted', fill: 0.45, width: 1.5 }),
		rT: text(275, 170, `T = ${Math.round(o.T)} K`, {
			size: 18,
			anchor: 'start',
			tone: o.Ttone ?? 'ink'
		})
	};
	// Arrow from the atom's edge (r 7); shorter when the gas is squeezed thin.
	const len = 8 + Math.min(1, gasH / 120) * (1 + 12 * Math.sqrt(o.T / 300));
	const w = XR - XL - 8;
	ATOMS.forEach(([fx, fy, deg], i) => {
		for (const side of [0, 1]) {
			const k = 2 * i + side;
			const x = XL + 4 + (side ? 1 - fx : fx) * w;
			const y = yG + fy * gasH;
			const a = ((side ? 180 - deg : deg) * Math.PI) / 180;
			out[`at${k}`] = counter(x, y, { r: 7, tone: 'blue' });
			out[`av${k}`] = segment(
				x + 8 * Math.cos(a),
				y - 8 * Math.sin(a),
				x + len * Math.cos(a),
				y - len * Math.sin(a),
				{
					width: 2,
					arrow: 'end',
					tone: 'blue'
				}
			);
		}
	});
	if (o.V) out.rV = text(275, 200, `V = ${o.V}`, { size: 18, anchor: 'start' });
	if (o.p) out.rP = text(275, 230, `p = ${o.p}`, { size: 18, anchor: 'start' });
	if (o.flame) {
		[XC - 40, XC, XC + 40].forEach((x, i) => {
			out[`fl${i}`] = polygon([x - 13, 405, x, 368, x + 13, 405], { tone: 'error', fill: 0.6 });
		});
		out.flL = text(XR + 12, 392, 'flame', { size: 15, anchor: 'start', tone: 'error' });
	}
	if (o.ghost !== undefined) {
		const g = gasTop(o.ghost);
		out.ghost = rect(XL + 4, g - 14, XR - XL - 8, 14, { tone: 'unknown', fill: 0, dashed: true });
	}
	if (o.rise) {
		out.rise = segment(58, gasTop(H_FREE), 58, gasTop(H_START), {
			width: 2,
			arrow: 'both',
			tone: 'muted'
		});
		out.riseL = text(56, 88, '20 cm', { size: 15, tone: 'muted' });
	}
	if (o.force) {
		out.fArr = segment(XC, yG + 80, XC, yG + 4, { width: 4, arrow: 'end', tone: 'blue' });
		out.fLab = text(275, 120, 'push: 1000 N', { size: 16, anchor: 'start', tone: 'blue' });
	}
	if (o.locked) {
		out.pinL = rect(XL - 12, yG - 26, 24, 10, { tone: 'error', fill: 0.8 });
		out.pinR = rect(XR - 12, yG - 26, 24, 10, { tone: 'error', fill: 0.8 });
		out.lockL = text(XC, yG - 80, 'locked', { size: 16, tone: 'error' });
	}
	if (o.wrapped) {
		out.wrL = rect(XL - 16, 70, 12, FLOOR - 70 + 16, { tone: 'muted', fill: 0.35, width: 0 });
		out.wrR = rect(XR + 4, 70, 12, FLOOR - 70 + 16, { tone: 'muted', fill: 0.35, width: 0 });
		out.wrB = rect(XL - 4, FLOOR + 4, XR - XL + 8, 12, { tone: 'muted', fill: 0.35, width: 0 });
		out.wrLab = text(XC, 400, 'wrapped: no heat', { size: 15, tone: 'muted' });
	}
	if (o.push) {
		out.push = segment(XC, 62, XC, yG - 60, { width: 4, arrow: 'end', tone: 'accent' });
		out.pushL = text(XC, 42, o.push, { size: 15, tone: 'accent' });
	}
	if (o.leak) {
		out.lkL = segment(XL - 4, 320, XL - 44, 320, { width: 3, arrow: 'end', tone: 'error' });
		out.lkR = segment(XR + 4, 320, XR + 44, 320, { width: 3, arrow: 'end', tone: 'error' });
		out.lkB = segment(XC, FLOOR + 4, XC, FLOOR + 40, { width: 3, arrow: 'end', tone: 'error' });
		out.lkLab = text(XC, 420, '150 J of heat out', { size: 15, tone: 'error' });
	}
	return out;
}

const startCyl = (extra: Partial<CylOpts> = {}) =>
	cylinder({ T: 300, h: H_START, flame: true, V: '3.0 L', ...extra });
const freeCyl = (extra: Partial<CylOpts> = {}) =>
	cylinder({ T: 500, h: H_FREE, flame: true, V: '5.0 L', ...extra });

// ── Energy bars ─────────────────────────────────────────────────────────────
function bars(y: number): Entities {
	const x0 = 430;
	return {
		bQ: rect(x0, y, 500 * J, 26, { tone: 'error', fill: 0.55, width: 1.5 }),
		bQl: text(x0, y - 14, 'heat in: $Q = 500$ J', { size: 16, anchor: 'start', tone: 'error' }),
		bU: rect(x0, y + 58, 300 * J, 26, { tone: 'accent', fill: 0.55, width: 1.5 }),
		bW: rect(x0 + 300 * J, y + 58, 200 * J, 26, { tone: 'blue', fill: 0.55, width: 1.5 }),
		bUl: text(x0, y + 102, '$\\Delta U = 300$ J', { size: 16, anchor: 'start', tone: 'accent' }),
		bUs: text(x0, y + 126, 'stays in the gas', { size: 14, anchor: 'start', tone: 'accent' }),
		bWl: text(x0 + 500 * J, y + 102, '$W = 200$ J', { size: 16, anchor: 'end', tone: 'blue' }),
		bWs: text(x0 + 500 * J, y + 126, 'leaves as work', { size: 14, anchor: 'end', tone: 'blue' })
	};
}

// ── Step 4: three cases ─────────────────────────────────────────────────────
type CaseKey = 'locked' | 'free' | 'pushed';

interface Case {
	title: string;
	Q: number;
	W: number;
	note: string;
}

const CASES: Record<CaseKey, Case> = {
	locked: { title: 'Piston locked', Q: 300, W: 0, note: 'All the heat stays inside' },
	free: { title: 'Piston free', Q: 500, W: 200, note: '200 J leaves as work' },
	pushed: { title: 'Pushed, no heat', Q: 0, W: -300, note: 'Your push does 300 J on the gas' }
};

/** "−300", "0", "500" with a true minus. */
const sgn = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
/** KaTeX: "-300" with a KaTeX minus. */
const kx = (v: number) => `${v}`;

function threeWays(key: CaseKey) {
	const c = CASES[key];
	const cyl =
		key === 'locked'
			? cylinder({ T: 500, h: H_START, flame: true, V: '3.0 L', p: '167 kPa', locked: true })
			: key === 'free'
				? cylinder({ T: 500, h: H_FREE, flame: true, V: '5.0 L', p: '100 kPa' })
				: cylinder({
						T: 500,
						h: H_PUSHED,
						V: '1.4 L',
						p: '359 kPa',
						wrapped: true,
						push: 'you push'
					});
	return {
		scene: {
			entities: {
				...cyl,
				head: text(595, 60, '300 K → 500 K in every case', { size: 20, tone: 'result' }),
				cases: panel(
					420,
					100,
					350,
					[
						`Heat in: $Q = ${kx(c.Q)}$ J`,
						`Work by gas: $W = ${kx(c.W)}$ J`,
						`$\\Delta U = Q - W = 300$ J`
					],
					{ title: c.title, size: 18, highlight: 2 }
				),
				note: text(595, 290, c.note, { size: 18 })
			}
		},
		metrics: { Q: `${sgn(c.Q)} J`, W: `${sgn(c.W)} J`, dU: '300 J', T: '500 K' }
	};
}

// ── Step 6: spray can ───────────────────────────────────────────────────────
const CAN_ATOMS: [number, number][] = [
	[135, 260],
	[180, 290],
	[140, 335],
	[185, 365],
	[150, 380]
];

function sprayCan(revealed: boolean): Entities {
	const out: Entities = {
		canB: rect(110, 190, 100, 210, { tone: 'muted', fill: 0.15, width: 3 }),
		canG: rect(114, 236, 92, 160, { tone: 'blue', fill: 0.16, width: 0 }),
		canC: rect(130, 160, 60, 30, { tone: 'muted', fill: 0.45, width: 2 }),
		canN: rect(190, 166, 22, 10, { tone: 'muted', fill: 0.7, width: 1.5 }),
		canF: counter(160, 138, { r: 15, tone: 'accent' }),
		canFl: text(160, 104, 'finger', { size: 15, tone: 'accent' }),
		canS: polygon([214, 171, 360, 125, 360, 221], { tone: 'blue', fill: 0.15, width: 0 }),
		canSl: text(300, 246, 'spray', { size: 15, tone: 'blue' })
	};
	CAN_ATOMS.forEach(([x, y], i) => {
		out[`cat${i}`] = counter(x, y, { r: 7, tone: 'blue' });
	});
	if (!revealed) {
		out.q1 = text(600, 140, 'Spray for 10 s:', { size: 22, tone: 'muted' });
		out.q2 = text(600, 185, 'the can feels cold.', { size: 24 });
		out.q3 = text(600, 240, 'Why?', { size: 40, tone: 'unknown' });
	} else {
		out.cUp1 = segment(160, 300, 160, 246, { width: 3, arrow: 'end', tone: 'blue' });
		out.canCold = text(160, 420, 'the can gets cold', { size: 16, tone: 'blue' });
		out.fl = panel(
			380,
			110,
			390,
			[
				'Too fast for heat to flow: $Q \\approx 0$',
				'Gas pushes the spray out: $W > 0$',
				'$\\Delta U = Q - W < 0$',
				'Less internal energy: colder'
			],
			{ title: 'First law', size: 16, highlight: 2 }
		);
	}
	return out;
}

// ── Step 7: watch the signs ─────────────────────────────────────────────────
function squeeze(revealed: boolean) {
	return {
		scene: {
			entities: {
				...cylinder({
					T: revealed ? 467 : 300,
					h: H_SQUEEZE,
					push: 'you push: 400 J of work',
					leak: true,
					Ttone: revealed ? 'result' : 'ink'
				}),
				signs: panel(
					420,
					90,
					350,
					[
						'Heat flows out: $Q = -150$ J',
						'Work on the gas: $W = -400$ J',
						'$\\Delta U = Q - W$',
						revealed ? '$= -150 + 400 = +250$ J' : '$= -150 - (-400) = \\ ?$'
					],
					{ title: 'Signs', size: 18, highlight: 3 }
				)
			}
		},
		metrics: {
			Q: '−150 J',
			W: '−400 J',
			dU: revealed ? '+250 J' : '?',
			T: revealed ? '467 K' : '300 K'
		}
	};
}

const doneMetrics = { Q: '500 J', W: '200 J', dU: '300 J', T: '500 K' };

const lesson: LessonInput = {
	id: 'first-law',
	title: 'The first law: heat, work and internal energy',
	summary:
		'A flame gives a gas 500 J of heat, but only 300 J stays inside it. Follow every joule as the gas warms up and lifts a piston, and see why a spray can goes cold.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['thermal-equilibrium', 'work'],
	metrics: [
		{ key: 'Q', label: 'Heat in' },
		{ key: 'W', label: 'Work by gas' },
		{ key: 'dU', label: 'Change in U' },
		{ key: 'T', label: 'Temperature' }
	],
	goals: [
		{ text: 'Predict that part of the heat given to a gas leaves it as work', step: 2 },
		{ text: 'Write the first law, $Q = \\Delta U + W$, and use it', step: 3 },
		{ text: 'Show that heating and pushing both change a gas’s internal energy', step: 4 },
		{
			text: 'Find the change in internal energy of an ideal gas from its temperature change',
			step: 5
		},
		{ text: 'Use the signs of $Q$ and $W$ correctly when a gas is squeezed or cooled', step: 7 }
	],
	steps: [
		{
			short: 'Heat a gas',
			chapter: 'problem',
			title: 'Where do the flame’s 500 J go?',
			body: [
				'A cylinder holds 3.0 L of helium at 300 K, under a piston that can slide up and down. A flame gives the gas <b>500 J</b> of heat. The gas warms to 500 K and pushes the piston up 20 cm.',
				'The energy in a gas’s particles is its <b>internal energy</b>, $U$. How much of the 500 J ends up there?'
			],
			callout: {
				kind: 'concept',
				text: 'From Module 04: internal energy is the kinetic and potential energy of all the particles. Heat is energy that flows because of a temperature difference.'
			},
			changes: [
				'+ cylinder of helium over a flame',
				'+ piston and its end position',
				'+ the question'
			],
			metrics: { Q: '500 J', W: '?', dU: '?', T: '300 K → 500 K' },
			scene: {
				entities: {
					...startCyl({ ghost: H_FREE, rise: true }),
					gasInfo: panel(
						420,
						80,
						350,
						[
							'Helium: 3.0 L at 300 K',
							'Flame gives: $Q = 500$ J',
							'Pushes the piston up 20 cm',
							'Ends at 5.0 L and 500 K',
							'Stays in the gas: ? J'
						],
						{ title: 'The gas', size: 18, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Where it goes',
			chapter: 'predict',
			title: 'Does all the heat stay in the gas?',
			body: ['The flame gives the gas 500 J. By how much does the gas’s internal energy go up?'],
			revealBody: [
				'<b>Only 300 J.</b> The gas pushes the piston and its load up, and doing that takes energy: 200 J leaves the gas as <b>work</b>. Only the other 300 J stays inside as internal energy.',
				'Energy is never lost or made. It goes in as heat and splits two ways.'
			],
			changes: [
				'~ the question',
				'~ (after you answer) piston rises 20 cm',
				'+ (after you answer) energy bars: 500 J = 300 J + 200 J'
			],
			metrics: { Q: '500 J', W: '?', dU: '?', T: '300 K' },
			predict: {
				question: 'The flame gives the gas 500 J of heat. Its internal energy goes up by…',
				choices: [
					{
						text: '500 J: all the heat stays in the gas',
						hint: 'The gas lifts the piston and its load. Lifting something takes energy. Where does it come from?'
					},
					{
						text: 'less than 500 J, because the gas does work lifting the piston',
						correct: true
					},
					{
						text: 'nothing, because a gas that expands stays at the same temperature',
						hint: 'The thermometer says 300 K → 500 K. The atoms are faster, so the internal energy has gone up.'
					}
				]
			},
			scene: {
				entities: {
					...startCyl({ ghost: H_FREE, rise: true }),
					q1: text(595, 90, 'Flame: 500 J in', { size: 22, tone: 'error' }),
					q2: text(595, 130, 'Gas: $\\Delta U = \\ ?$ J', { size: 24 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...freeCyl({ rise: true }),
									q1: text(595, 90, 'Flame: 500 J in', { size: 22, tone: 'error' }),
									...bars(170)
								}
							},
							metrics: doneMetrics
						}
					: {}
		},
		{
			short: 'Count the joules',
			chapter: 'derive',
			title: 'The first law: $Q = \\Delta U + W$',
			body: [
				'The gas presses on the piston with 100 kPa on 100 cm², a force of 1000 N. Moving it 0.20 m, the gas does work $W = F \\times d = 1000 \\times 0.20 = 200$ J.',
				'The heat in, $Q$, must all go somewhere: into the gas as $\\Delta U$, or out as work $W$. So <b>$Q = \\Delta U + W$</b>. This is the <b>first law of thermodynamics</b>: energy conservation for a gas.'
			],
			callout: {
				kind: 'concept',
				text: '$\\Delta$ (delta) means “change in”. $\\Delta U$ is the internal energy at the end minus the internal energy at the start.'
			},
			changes: ['+ force on the piston', '~ energy bars move up', '+ the first-law working'],
			metrics: doneMetrics,
			scene: {
				entities: {
					...freeCyl({ rise: true, force: true }),
					...bars(60),
					law: panel(
						420,
						205,
						350,
						[
							'Work: $W = F \\times d$',
							'$= 1000\\ \\text{N} \\times 0.20\\ \\text{m} = 200\\ \\text{J}$',
							'Heat in = stays + goes out',
							'$Q = \\Delta U + W$',
							'$500 = \\Delta U + 200$, so $\\Delta U = 300\\ \\text{J}$'
						],
						{ title: 'Follow every joule', size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Heat or push',
			chapter: 'explore',
			title: 'Three ways to warm the same gas by 200 K',
			body: [
				'Switch between the cases. Each one takes the helium from 300 K to 500 K, so each one gives it the same <b>$\\Delta U = 300$ J</b>.',
				'Locked, the gas can’t move the piston, so all 300 J of heat stays inside. Free, it needs 500 J, because 200 J leaves as work. Pushed, no heat goes in at all: <b>your push does 300 J of work on the gas</b>, and that warms it.'
			],
			callout: {
				kind: 'insight',
				text: 'The gas can’t tell where its energy came from. Heat and work are two ways of moving energy in or out. Once it is inside, it is all internal energy.'
			},
			changes: [
				'+ three cases to switch between',
				'~ cylinder, readings and working follow the case'
			],
			metrics: threeWays('free').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'free',
				options: [
					{ value: 'locked', label: 'Piston locked' },
					{ value: 'free', label: 'Piston free' },
					{ value: 'pushed', label: 'Pushed, no heat' }
				]
			},
			scene: threeWays('free').scene,
			live: (v) => {
				const k = String(v.case);
				return threeWays(k === 'locked' || k === 'pushed' ? k : 'free');
			}
		},
		{
			short: 'Why 300 J?',
			chapter: 'derive',
			title: 'The internal energy of an ideal gas',
			body: [
				'From the last lesson: an atom’s average kinetic energy is $\\tfrac32 kT$. Ideal gas atoms don’t pull on each other, so they have no potential energy. Add up all $N$ atoms: <b>$U = \\tfrac32 NkT = \\tfrac32 nRT$</b>, since $Nk = nR$.',
				'So an ideal gas’s internal energy depends <b>only on its temperature</b>. For this helium, $\\Delta U = \\tfrac32 \\times 1.0 \\times 200 = 300$ J, whichever way it was warmed.'
			],
			callout: {
				kind: 'concept',
				text: 'Helium atoms only fly about. The molecules in air are pairs of atoms that also spin, which stores more energy: for air, $U = \\tfrac52 nRT$.'
			},
			changes: ['~ cylinder: piston free', '+ the working for U'],
			metrics: doneMetrics,
			scene: {
				entities: {
					...freeCyl({ p: '100 kPa' }),
					uWork: panel(
						412,
						50,
						360,
						[
							'One atom: average KE $= \\tfrac32 kT$',
							'$N$ atoms: $U = \\tfrac32 NkT = \\tfrac32 nRT$',
							'$nR = \\frac{pV}{T} = \\frac{100\\,000 \\times 0.0030}{300} = 1.0$ J/K',
							'$\\Delta U = \\tfrac32 nR\\,\\Delta T = \\tfrac32 \\times 1.0 \\times 200$',
							'$= 300\\ \\text{J}$ ✓'
						],
						{ title: 'Helium’s internal energy', size: 17, highlight: 4 }
					),
					onlyT: text(585, 330, '$U$ depends only on $T$', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'A cold spray can',
			chapter: 'predict',
			title: 'Why does a spray can get cold?',
			body: [
				'Hold down the button of a spray can (deodorant, or a can of air for cleaning keyboards) for 10 seconds. The can gets cold in your hand, although nothing inside was cold to begin with. Why?'
			],
			revealBody: [
				'The gas inside expands and <b>pushes the spray out</b> against the air outside. That is work done by the gas, so $W$ is positive.',
				'It happens too fast for much heat to flow in from your hand: $Q \\approx 0$. So $\\Delta U = Q - W$ is negative. The gas <b>pays for the work with its own internal energy</b>, and it cools. In most real cans some of the gas is stored as a liquid, which boils to refill the space; boiling takes in energy too, so the can cools even more.'
			],
			changes: [
				'− cylinder and panel',
				'+ spray can',
				'~ (after you answer) the first law for the can'
			],
			metrics: { Q: '≈ 0 J', W: '?', dU: '?', T: '?' },
			predict: {
				question: 'The can gets cold because…',
				choices: [
					{
						text: 'the gas does work pushing the spray out, using its own internal energy',
						correct: true
					},
					{
						text: 'the can is emptier, and less gas means a lower temperature',
						hint: 'A half-empty can left on a shelf is at room temperature. It is the spraying that cools it.'
					},
					{
						text: 'cold gas flows out and leaves the can cold too',
						hint: 'The gas went in at room temperature. Nothing called cold flows. Ask where the gas’s energy went.'
					}
				]
			},
			scene: { entities: sprayCan(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sprayCan(true) },
							metrics: { Q: '≈ 0 J', W: '> 0', dU: '< 0', T: 'falls' }
						}
					: {}
		},
		{
			short: 'Watch the signs',
			chapter: 'technique',
			title: 'Squeeze the gas while heat leaks out',
			body: [
				'You push the piston in, doing <b>400 J of work on the gas</b>. At the same time 150 J of heat leaks out through the walls. What is $\\Delta U$, in joules?'
			],
			revealBody: [
				'<b>$\\Delta U = +250$ J.</b> Your 400 J goes in, 150 J leaks out, and 250 J stays. With $nR = 1.0$ J/K, $\\Delta T = 250 \\div 1.5 = 167$ K, so the helium warms from 300 K to 467 K.'
			],
			callout: {
				kind: 'warn',
				text: 'In $Q = \\Delta U + W$, $W$ is the work done <b>by</b> the gas. Squeeze the gas and $W$ is negative; let heat out and $Q$ is negative. Some books write $\\Delta U = Q + W$ with $W$ done <b>on</b> the gas: same physics, opposite sign for $W$.'
			},
			changes: ['− spray can', '+ cylinder being squeezed, losing heat', '+ signs working'],
			metrics: squeeze(false).metrics,
			interact: {
				kind: 'input',
				prompt: '$\\Delta U = \\ ?$ J',
				answer: 250,
				hints: [
					{ values: [550], text: 'Heat leaks out, so $Q$ is negative: $Q = -150$ J.' },
					{
						values: [-550],
						text: 'You did work on the gas, so $W = -400$ J, and $-(-400) = +400$.'
					},
					{ values: [-250], text: 'Check both signs: $\\Delta U = -150 - (-400)$.' }
				],
				otherHint: 'Start from $\\Delta U = Q - W$ with $Q = -150$ and $W = -400$.'
			},
			scene: squeeze(false).scene,
			live: ({ revealed }) => squeeze(revealed)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>first law</b>: heat in = rise in internal energy + work done by the gas, <b>$Q = \\Delta U + W$</b>. It is energy conservation.</li><li>Heat a gas that can expand and part of the heat leaves as work: 500 J in, 200 J out, 300 J stays.</li><li>Heating and pushing both change internal energy. The gas can’t tell which.</li><li>An ideal gas’s internal energy depends only on its temperature: $U = \\tfrac32 nRT$ for helium, $\\tfrac52 nRT$ for air.</li><li>Signs: $Q < 0$ when heat leaves; $W < 0$ when the gas is squeezed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: draw a gas’s pressure against its volume, and see the work as an area.'
			},
			changes: ['− signs working', '+ energy bars', '+ recap card'],
			metrics: doneMetrics,
			scene: {
				entities: {
					...freeCyl(),
					...bars(60),
					rules: panel(
						420,
						205,
						350,
						[
							'$Q = \\Delta U + W$',
							'$Q$: heat into the gas',
							'$W$: work done by the gas',
							'Heat or work: both change $U$',
							'Ideal gas: $U = \\tfrac32 nRT$ (helium)'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'An ideal gas is squeezed slowly, and heat leaks out so that its temperature stays the same. Its internal energy…',
			choices: [
				{ text: 'rises, because work was done on it' },
				{ text: 'falls, because heat left it' },
				{ text: 'stays the same', correct: true },
				{ text: 'drops to zero' }
			],
			explain:
				'An ideal gas’s internal energy $U = \\tfrac32 nRT$ depends only on its temperature. Same temperature, same $U$: the work done on it all leaves as heat.'
		},
		{
			kind: 'number',
			question:
				'A gas is given 800 J of heat and does 300 J of work pushing a piston out. By how much does its internal energy rise?',
			answer: 500,
			unit: 'J',
			explain: '$Q = \\Delta U + W$, so $\\Delta U = 800 - 300 = 500$ J.'
		}
	]
};

export default lesson;
