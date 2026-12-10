import type { Entity, Tone } from '@dfs/engine';
import { atom, glass, shellAngles } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/06-lattice-energy.md
 * The Born–Haber diagram is built from math-2d segments and text, drawn to
 * scale like the earlier cycles in this module: 0.32 units per kJ/mol, the
 * elements at y 282. Ions follow ionic-bonding: sodium / cations `accent`,
 * chloride / anions `teal`, radii 0.3 units per pm.
 *
 * Numbers (checked with python3, kJ/mol): NaCl ΔfH° −411; Na(s) → Na(g)
 * +107; ½Cl2 → Cl +121 (½ × 242); IE Na +496; EA Cl −349. Swap +147.
 * Climb 375; lattice energy −411 − 375 = −786 (data books −787).
 * KCl: 89 + 121 + 419 − 349 = 280; −437 − 280 = −717.
 * MgO: 148 + 738 + 1451 + 248 − 141 + 798 = 3242; −602 − 3242 = −3844.
 */

type Entities = Record<string, Entity>;

const K = 0.32;
const ZERO = 282;
const yOf = (h: number) => ZERO - h * K;
const Y1 = yOf(107); // 248
const Y2 = yOf(228); // 209
const Y3 = yOf(724); // 50
const Y4 = yOf(375); // 162
const YF = yOf(-411); // 413.5

function arrow(
	id: string,
	x: number,
	y1: number,
	y2: number,
	label: string,
	side: 1 | -1,
	tone: Tone = 'ink',
	labelY = (y1 + y2) / 2
): Entities {
	return {
		[id]: segment(x, y1, x, y2, { arrow: 'end', width: 3, tone }),
		[`${id}L`]: text(x + side * 10, labelY, label, {
			size: 15,
			tone,
			anchor: side > 0 ? 'start' : 'end'
		})
	};
}

// ── Step 1: sodium + chlorine → salt ───────────────────────────────────────
function saltGrid(x0: number, y0: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++)
		for (let j = 0; j < 4; j++)
			out[`s${i}${j}`] = counter(x0 + i * 26, y0 + j * 26, {
				r: (i + j) % 2 ? 12 : 9,
				tone: (i + j) % 2 ? 'teal' : 'accent'
			});
	return out;
}

function elements(): Entities {
	return {
		sodium: rect(40, 240, 70, 40, { tone: 'muted', fill: 0.45 }),
		naL: text(75, 310, 'sodium', { size: 16 }),
		jar: glass('jar', 175, 330, { fill: 0.95, liquid: '#c5d94a', liquidAlpha: 0.45 }),
		clL: text(175, 355, 'chlorine', { size: 16 }),
		go: segment(225, 260, 265, 260, { arrow: 'end', width: 2.5 }),
		...saltGrid(288, 221),
		saltL: text(327, 330, 'salt', { size: 16 }),
		eq: text(590, 90, '$\\ce{Na(s) + 1/2Cl2(g) -> NaCl(s)}$', { size: 20 }),
		dfh: text(590, 140, '$\\Delta_f H^\\circ = -411$ kJ/mol', { size: 19 }),
		cost: text(590, 220, 'Making $\\ce{Na+}$ costs 496 kJ/mol', { size: 18 }),
		ask: text(590, 290, 'Who pays?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: swap one electron ──────────────────────────────────────────────
const R = { r0: 30, gap: 22 };
const METAL = { nucleusTone: 'accent', electron: 'cross', electronTone: 'accent' } as const;
const NONMETAL = { nucleusTone: 'teal', crossTone: 'accent' } as const;

function swap(after: boolean): Entities {
	const out: Entities = {
		na: atom(180, 200, after ? [2, 8] : [2, 8, 1], {
			...R,
			...METAL,
			nucleus: 'Na',
			angles: [shellAngles(2, 30), shellAngles(8, 52), [0]],
			...(after ? { charge: '+' } : {})
		}),
		cl: atom(420, 200, after ? [2, 8, 8] : [2, 8, 7], {
			...R,
			...NONMETAL,
			nucleus: 'Cl',
			...(after ? { crosses: 1, charge: '−' } : {})
		}),
		naL: text(180, 300, after ? '$\\ce{Na+}$ ion (gas)' : 'sodium atom (gas)', { size: 16 }),
		clL: text(420, 300, after ? '$\\ce{Cl-}$ ion (gas)' : 'chlorine atom (gas)', { size: 16 }),
		card: panel(
			530,
			90,
			245,
			[
				'Pull off Na’s electron: +496',
				'Cl takes the electron: −349',
				after ? 'Overall: +147 kJ/mol' : 'Overall: ?'
			],
			{ title: 'For 1 mol of atoms', size: 16, highlight: 2 }
		)
	};
	if (!after) out.move = segment(262, 200, 330, 200, { tone: 'accent', width: 2.5, arrow: 'end' });
	return out;
}

// ── Step 3: ions snap together ─────────────────────────────────────────────
const APART: [number, number][] = [
	[90, 115],
	[330, 115],
	[205, 175],
	[395, 215],
	[85, 305],
	[255, 335],
	[385, 330],
	[160, 250]
];

function ions(lattice: boolean): Entities {
	const out: Entities = {
		box: rect(40, 70, 400, 310, { tone: 'muted', dashed: true, width: 1.5 }),
		cap: text(240, 405, lattice ? 'ions packed in a crystal' : 'ions in a gas, far apart', {
			size: 16,
			tone: 'muted'
		}),
		hi: segment(520, 120, 700, 120, { width: 4 }),
		hiL: text(610, 96, '$\\ce{Na+(g) + Cl-(g)}$', { size: 16 }),
		lo: segment(520, 350, 700, 350, { width: 4 }),
		loL: text(610, 374, '$\\ce{NaCl(s)}$', { size: 16 }),
		...arrow('lat', 610, 120, 350, 'lattice energy = ?', 1, 'unknown'),
		dot: counter(690, lattice ? 337 : 107, { r: 8, tone: 'accent' })
	};
	for (let i = 0; i < 8; i++) {
		const row = Math.floor(i / 4);
		const col = i % 4;
		const isNa = (row + col) % 2 === 0;
		const [ax, ay] = APART[i]!;
		const x = lattice ? 162 + col * 52 : ax;
		const y = lattice ? 204 + row * 52 : ay;
		out[`ion${i}`] = counter(x, y, {
			r: isNa ? 14 : 25,
			tone: isNa ? 'accent' : 'teal',
			text: isNa ? '+' : '−'
		});
	}
	return out;
}

// ── Steps 4, 5, 8: the Born–Haber diagram ──────────────────────────────────
const STEPS = [
	{ name: 'Atomise sodium', eq: '$\\ce{Na(s) -> Na(g)}$', dh: '+107 kJ/mol' },
	{ name: 'Atomise chlorine', eq: '$\\ce{1/2Cl2(g) -> Cl(g)}$', dh: '+121 kJ/mol' },
	{ name: 'Ionise sodium', eq: '$\\ce{Na(g) -> Na+(g) + e-}$', dh: '+496 kJ/mol' },
	{ name: 'Chlorine gains the electron', eq: '$\\ce{Cl(g) + e- -> Cl-(g)}$', dh: '−349 kJ/mol' },
	{ name: 'Ions form the lattice', eq: '$\\ce{Na+(g) + Cl-(g) -> NaCl(s)}$', dh: '$\\Delta H = ?$' }
];

function cycle(stage: number, latt = '?', lattTone: Tone = 'unknown'): Entities {
	const out: Entities = {
		axis: segment(35, 425, 35, 25, { arrow: 'end', width: 2.5 }),
		axisL: text(47, 25, 'Enthalpy, H', { size: 15, tone: 'muted', anchor: 'start' }),
		l0: segment(200, ZERO, 330, ZERO, { width: 4 }),
		l0L: text(340, ZERO, '$\\ce{Na(s) + 1/2Cl2(g)}$', { size: 15, anchor: 'start' }),
		lf: segment(60, YF, 330, YF, { width: 4 }),
		lfL: text(340, YF, '$\\ce{NaCl(s)}$', { size: 15, anchor: 'start' }),
		...arrow('fm', 215, ZERO, YF, '−411', 1, 'blue')
	};
	if (stage >= 1) {
		out.l1 = segment(200, Y1, 330, Y1, { width: 4 });
		out.l1L = text(340, Y1, '$\\ce{Na(g) + 1/2Cl2(g)}$', { size: 15, anchor: 'start' });
		Object.assign(out, arrow('s1', 250, ZERO, Y1, '+107', -1, 'error'));
	}
	if (stage >= 2) {
		out.l2 = segment(200, Y2, 330, Y2, { width: 4 });
		out.l2L = text(340, Y2, '$\\ce{Na(g) + Cl(g)}$', { size: 15, anchor: 'start' });
		Object.assign(out, arrow('s2', 280, Y1, Y2, '+121', -1, 'error'));
	}
	if (stage >= 3) {
		out.l3 = segment(200, Y3, 330, Y3, { width: 4 });
		out.l3L = text(340, Y3, '$\\ce{Na+(g) + e- + Cl(g)}$', { size: 15, anchor: 'start' });
		Object.assign(out, arrow('s3', 310, Y2, Y3, '+496', -1, 'error'));
	}
	if (stage >= 4) {
		out.l4 = segment(60, Y4, 240, Y4, { width: 4 });
		out.l4L = text(70, Y4 - 18, '$\\ce{Na+(g) + Cl-(g)}$', { size: 15, anchor: 'start' });
		Object.assign(out, arrow('s4', 220, Y3, Y4, '−349', -1, 'blue'));
	}
	if (stage >= 5) Object.assign(out, arrow('lt', 90, Y4, YF, latt, 1, lattTone, 330));
	return out;
}

function climb(stage: number) {
	const s = STEPS[Math.max(0, Math.min(4, stage - 1))]!;
	return {
		scene: {
			entities: {
				...cycle(stage),
				card: panel(505, 90, 270, [s.name, s.eq, s.dh], {
					title: `Step ${stage} of 5`,
					size: 15,
					highlight: 2
				})
			}
		},
		metrics: {
			dfh: '−411 kJ/mol',
			ions: stage >= 4 ? '+375 kJ/mol' : '?',
			latt: '?'
		}
	};
}

// ── Step 6: potassium chloride ─────────────────────────────────────────────
function kcl(revealed: boolean): Entities {
	const out: Entities = {
		data: table(
			40,
			70,
			[
				['Step', 'kJ/mol'],
				['Atomise potassium', '+89'],
				['Atomise chlorine', '+121'],
				['Ionise potassium', '+419'],
				['Chlorine gains an electron', '−349'],
				['$\\Delta_f H^\\circ$ of $\\ce{KCl(s)}$', '−437']
			],
			{ colW: [300, 130], rowH: 40, size: 16 }
		),
		ask: text(235, 360, 'Lattice energy of $\\ce{KCl}$ = ?', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed)
		out.work = panel(
			500,
			70,
			270,
			['Climb: $89 + 121 + 419 - 349$', '$= 280$', '$L = -437 - 280$', '$L = -717$ kJ/mol'],
			{ title: 'Route 1 = route 2', size: 16, highlight: 3 }
		);
	return out;
}

// ── Step 7: charge and size ────────────────────────────────────────────────
interface Salt {
	cat: string;
	an: string;
	rc: number;
	ra: number;
	qc: string;
	qa: string;
	names: string;
	dist: string;
	charges: string;
	dfh: string;
	ions: string;
	latt: number;
}

const SALTS: Record<string, Salt> = {
	nacl: {
		cat: 'Na',
		an: 'Cl',
		rc: 30,
		ra: 53,
		qc: '+',
		qa: '−',
		names: '$\\ce{Na+}$ and $\\ce{Cl-}$',
		dist: 'centres 0.28 nm apart',
		charges: 'charges +1 and −1',
		dfh: '−411 kJ/mol',
		ions: '+375 kJ/mol',
		latt: -786
	},
	kcl: {
		cat: 'K',
		an: 'Cl',
		rc: 41,
		ra: 53,
		qc: '+',
		qa: '−',
		names: '$\\ce{K+}$ and $\\ce{Cl-}$',
		dist: 'centres 0.32 nm apart',
		charges: 'charges +1 and −1',
		dfh: '−437 kJ/mol',
		ions: '+280 kJ/mol',
		latt: -717
	},
	mgo: {
		cat: 'Mg',
		an: 'O',
		rc: 21,
		ra: 41,
		qc: '2+',
		qa: '2−',
		names: '$\\ce{Mg^2+}$ and $\\ce{O^2-}$',
		dist: 'centres 0.21 nm apart',
		charges: 'charges +2 and −2',
		dfh: '−602 kJ/mol',
		ions: '+3242 kJ/mol',
		latt: -3844
	}
};
const SALT_ORDER = ['nacl', 'kcl', 'mgo'];
const SALT_F = ['$\\ce{NaCl}$', '$\\ce{KCl}$', '$\\ce{MgO}$'];

function pair(key: string) {
	const k = SALTS[key] ? key : 'nacl';
	const s = SALTS[k]!;
	const left = 230 - (s.rc + s.ra);
	const out: Entities = {
		cat: counter(left + s.rc, 190, { r: s.rc, tone: 'accent', text: s.qc }),
		an: counter(left + 2 * s.rc + s.ra, 190, { r: s.ra, tone: 'teal', text: s.qa }),
		names: text(230, 280, s.names, { size: 18 }),
		dist: text(230, 315, s.dist, { size: 16 }),
		charges: text(230, 350, s.charges, { size: 16 }),
		chartT: text(620, 45, 'Lattice energy (kJ/mol)', { size: 15, tone: 'muted' })
	};
	SALT_ORDER.forEach((id, i) => {
		const v = SALTS[id]!.latt;
		const h = (-v * 280) / 3844;
		const x = 520 + 100 * i;
		const tone: Tone = id === k ? 'accent' : 'muted';
		out[`b${i}`] = rect(x - 30, 370 - h, 60, h, { tone, fill: 0.45, width: 2 });
		out[`bv${i}`] = text(x, 370 - h - 14, `−${-v}`, { size: 15, tone });
		out[`bn${i}`] = text(x, 395, SALT_F[i]!, { size: 15 });
	});
	return {
		scene: { entities: out },
		metrics: {
			dfh: s.dfh,
			ions: s.ions,
			latt: `${s.latt < 0 ? '−' : ''}${Math.abs(s.latt)} kJ/mol`
		}
	};
}

const NACL = { dfh: '−411 kJ/mol', ions: '+375 kJ/mol', latt: '−786 kJ/mol' };

const lesson: LessonInput = {
	id: 'lattice-energy',
	title: 'Lattice energy and the Born–Haber cycle',
	summary:
		'Turning sodium into an ion costs energy, yet sodium and chlorine make salt with a burst of heat. Climb a Hess’s law cycle and find the hidden payment that holds every salt crystal together.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['hess-law', 'ionic-lattices', 'ionisation-energy'],
	metrics: [
		{ key: 'dfh', label: 'ΔfH°' },
		{ key: 'ions', label: 'Making gas ions' },
		{ key: 'latt', label: 'Lattice energy' }
	],
	goals: [
		{
			text: 'Explain why moving an electron from sodium to chlorine costs energy overall',
			step: 2
		},
		{ text: 'Define lattice energy and say why it is negative', step: 3 },
		{ text: 'Build a Born–Haber cycle and use it to find a lattice energy', step: 5 },
		{ text: 'Explain how ion charge and ion size change the lattice energy', step: 7 }
	],
	steps: [
		{
			short: 'Salt from elements',
			chapter: 'problem',
			title: 'Where does the heat come from?',
			body: [
				'Hot sodium metal burns in chlorine gas with a bright yellow flame and makes table salt. Each mole of salt formed gives out <b>411 kJ</b> of heat. This is only done as a demonstration, in a fume cupboard behind a safety screen, because chlorine is poisonous.',
				'But salt is made of ions, and pulling an electron off a sodium atom costs 496 kJ/mol. So where does all that heat come from?'
			],
			callout: {
				kind: 'concept',
				text: '$\\Delta_f H^\\circ$ is the standard enthalpy of formation from the last lesson: 1 mol of the compound made from its elements in their standard states.'
			},
			changes: ['+ sodium, chlorine and salt', '+ the formation equation', '+ the question'],
			metrics: { dfh: '−411 kJ/mol', ions: '?', latt: '?' },
			scene: { entities: elements() }
		},
		{
			short: 'Swap one electron',
			chapter: 'predict',
			title: 'Does swapping the electron give out energy?',
			body: [
				'Take sodium and chlorine as single atoms in a gas, far apart. Pulling the outer electron off a sodium atom costs 496 kJ/mol: this is sodium’s <b>ionisation energy</b>. When a chlorine atom takes an electron, 349 kJ/mol comes out: chlorine’s <b>electron affinity</b>.',
				'Both end up with full outer shells. Overall, is energy given out or taken in?'
			],
			revealBody: [
				'Taken in: $+496 - 349 = $ <b>+147 kJ/mol</b>. Making separate ions costs energy. So the heat from making salt must come from somewhere else.'
			],
			callout: {
				kind: 'warn',
				text: 'Full shells don’t pay for themselves. Moving the electron costs energy overall; something else has to pay, and the next step shows what.'
			},
			changes: [
				'− elements and equation',
				'+ a sodium atom and a chlorine atom',
				'+ the electron-swap card',
				'~ (after you answer) the atoms become ions'
			],
			metrics: { dfh: '−411 kJ/mol', ions: '?', latt: '?' },
			predict: {
				question:
					'Sodium atoms give one electron each to chlorine atoms, all as a gas. Overall, energy is…',
				choices: [
					{
						text: 'given out, because both get full outer shells',
						hint: 'A full shell doesn’t make energy. Add the two numbers on the card: +496 and −349.'
					},
					{
						text: 'taken in, because pulling the electron off costs more than chlorine gives back',
						correct: true
					},
					{
						text: 'zero, because the electron only moves from one atom to the other',
						hint: 'Pulling the electron off sodium and giving it to chlorine involve different amounts of energy: 496 and 349 kJ/mol.'
					}
				]
			},
			scene: { entities: swap(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: swap(true) } } : {})
		},
		{
			short: 'Ions snap together',
			chapter: 'explore',
			title: 'Lattice energy: the ions pull together',
			body: [
				'Opposite charges attract. Let the gas ions go and they rush together, each $\\ce{Na+}$ surrounded by $\\ce{Cl-}$ and each $\\ce{Cl-}$ by $\\ce{Na+}$. Switch between the two pictures.',
				'The <b>lattice energy</b> (lattice enthalpy) is the enthalpy change when <b>1 mol of an ionic solid forms from its ions as a gas</b>: $\\ce{Na+(g) + Cl-(g) -> NaCl(s)}$. The ions fall together, so energy comes out: it is negative.',
				'You can’t measure it directly: nobody can make a gas of separate ions and catch the heat as they meet.'
			],
			callout: {
				kind: 'warn',
				text: 'Some books, including NCERT, define lattice enthalpy the other way round: breaking 1 mol of solid into gas ions. That is the same size with the opposite sign, so it is positive. Always check which way a book defines it.'
			},
			changes: [
				'− atoms and card',
				'+ eight ions in a box',
				'+ the lattice-energy levels',
				'+ switch: far apart, in a lattice'
			],
			metrics: { dfh: '−411 kJ/mol', ions: '?', latt: '?' },
			interact: {
				kind: 'toggle',
				key: 'ions',
				label: 'Ions',
				value: 'apart',
				options: [
					{ value: 'apart', label: 'Ions far apart' },
					{ value: 'lattice', label: 'Ions in a lattice' }
				]
			},
			scene: { entities: ions(false) },
			live: (v) => ({ scene: { entities: ions(String(v.ions) === 'lattice') } })
		},
		{
			short: 'Climb the cycle',
			chapter: 'explore',
			title: 'From the elements to gas ions, one step at a time',
			body: [
				'Go round instead. Start from the elements, sodium metal and chlorine gas, and build the gas ions step by step. Drag the slider to add each step.',
				'First turn solid sodium into gas atoms, then split chlorine molecules into atoms. Then pull an electron off each sodium atom and give it to a chlorine atom. Finally let the gas ions fall together into the crystal: that last drop is the lattice energy.'
			],
			callout: {
				kind: 'concept',
				text: 'Turning an element into gas atoms is called atomisation. Splitting ½ mol of $\\ce{Cl2}$ costs half the Cl–Cl bond enthalpy from the bond-enthalpy lesson: 242 ÷ 2 = 121 kJ/mol.'
			},
			changes: ['− ions and toggle', '+ enthalpy diagram to scale', '+ slider: one step at a time'],
			metrics: { dfh: '−411 kJ/mol', ions: '?', latt: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Step', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: climb(1).scene,
			live: (v) => climb(Math.round(Number(v.stage)))
		},
		{
			short: 'Close the loop',
			chapter: 'derive',
			title: 'The Born–Haber cycle gives the lattice energy',
			body: [
				'Both routes start at the elements and end at solid salt. By Hess’s law they give the same total: $-411 = 107 + 121 + 496 - 349 + L$, where $L$ is the lattice energy.',
				'The climbing steps add up to 375, so $L = -411 - 375 = $ <b>−786 kJ/mol</b> (data books give −787). This loop is called the <b>Born–Haber cycle</b>.',
				'Look at the picture: the lattice drop is the biggest arrow. It pays for making the ions and still leaves 411 kJ/mol to spare.'
			],
			callout: {
				kind: 'insight',
				text: 'So salt forms because the ions attract each other so strongly in the crystal, not because the electron swap gives out energy.'
			},
			changes: [
				'~ the slider goes; every step stays drawn',
				'+ working',
				'~ the lattice arrow becomes −786'
			],
			metrics: NACL,
			scene: {
				entities: {
					...cycle(5, '−786', 'result'),
					card: panel(
						505,
						90,
						270,
						[
							'$-411 = 107 + 121$',
							'$\\qquad + 496 - 349 + L$',
							'$-411 = 375 + L$',
							'$L = -411 - 375$',
							'$L = -786$ kJ/mol'
						],
						{ title: 'Route 1 = route 2', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Your turn: KCl',
			chapter: 'technique',
			title: 'Find the lattice energy of potassium chloride',
			body: [
				'Potassium chloride, $\\ce{KCl}$, is sold as a low-sodium salt. Its cycle has the same steps as salt’s, with potassium in place of sodium. Use the data to find its lattice energy.',
				'Hint: add up the climbing steps first, then use route 1 = route 2.'
			],
			revealBody: [
				'Climb: $89 + 121 + 419 - 349 = 280$. So $L = -437 - 280 = $ <b>−717 kJ/mol</b>, a little less negative than salt’s −786.'
			],
			changes: ['− the diagram', '+ potassium chloride data', '~ (after you answer) the working'],
			metrics: { dfh: '−437 kJ/mol', ions: '?', latt: '?' },
			interact: {
				kind: 'input',
				prompt: 'Lattice energy of KCl in kJ/mol (include the sign)',
				answer: -717,
				tolerance: 1,
				hints: [
					{
						values: [717],
						text: 'Right size. The ions fall together, so energy comes out: negative.'
					},
					{
						values: [-157],
						text: 'You added the climb. Route 1 = route 2 means −437 = 280 + L, so L = −437 − 280.'
					},
					{
						values: [-1415],
						text: 'Chlorine gaining an electron gives energy out: count it as −349, not +349.'
					}
				],
				otherHint: 'Add the four climbing steps (280), then L = −437 − 280.'
			},
			scene: { entities: kcl(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: kcl(true) },
							metrics: { dfh: '−437 kJ/mol', ions: '+280 kJ/mol', latt: '−717 kJ/mol' }
						}
					: {}
		},
		{
			short: 'Charge and size',
			chapter: 'explore',
			title: 'Smaller ions and bigger charges pull harder',
			body: [
				'Switch between the three salts. A potassium ion is bigger than a sodium ion, so in $\\ce{KCl}$ the charges sit further apart and pull less: −717 instead of −786 kJ/mol.',
				'Magnesium oxide has ions with <b>double charges</b>, +2 and −2, which pull four times as hard, and they sit closer together. Its lattice energy is about five times salt’s: −3844 kJ/mol. That is why it melts at 2852 °C, against 801 °C for salt.'
			],
			callout: {
				kind: 'insight',
				text: '<b>Smaller ions and bigger charges give a more negative lattice energy.</b> Magnesium oxide’s cycle needs two ionisation energies and two electron gains, but the method is the same.'
			},
			changes: [
				'− KCl data and working',
				'+ one pair of ions to scale',
				'+ lattice-energy bars',
				'+ switch: NaCl, KCl, MgO'
			],
			metrics: NACL,
			interact: {
				kind: 'toggle',
				key: 'salt',
				label: 'Salt',
				value: 'nacl',
				options: [
					{ value: 'nacl', label: 'NaCl' },
					{ value: 'kcl', label: 'KCl' },
					{ value: 'mgo', label: 'MgO' }
				]
			},
			scene: pair('nacl').scene,
			live: (v) => pair(String(v.salt))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Making gas ions from atoms costs energy: for sodium and chlorine, $+496 - 349 = +147$ kJ/mol.</li><li><b>Lattice energy:</b> the enthalpy change when 1 mol of ionic solid forms from its gas ions. It is negative and can’t be measured directly.</li><li><b>Born–Haber cycle:</b> elements → gas atoms → gas ions → lattice equals elements → solid, so $\\Delta_f H^\\circ$ = sum of the steps + lattice energy.</li><li>Smaller ions and bigger charges make the lattice energy more negative.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: entropy. Why do some changes happen on their own even when they take in heat?'
			},
			changes: ['− ion pair and bars', '+ the salt cycle with every value filled in'],
			metrics: NACL,
			scene: {
				entities: {
					...cycle(5, '−786', 'result'),
					s1: text(640, 220, 'route 1 = route 2', { size: 20 }),
					s2: text(640, 265, '$-411 = 375 + (-786)$', { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'For an ionic solid, $\\Delta_f H^\\circ = -400$ kJ/mol, and turning its elements into gas ions costs +350 kJ/mol in all. What is its lattice energy in kJ/mol (include the sign)?',
			answer: -750,
			tolerance: 0.5,
			unit: 'kJ/mol',
			explain:
				'$\\Delta_f H^\\circ$ = steps + lattice energy, so lattice energy $= -400 - 350 = -750$ kJ/mol.'
		},
		{
			kind: 'choice',
			question: 'Which has the more negative lattice energy?',
			choices: [
				{ text: '$\\ce{NaCl}$' },
				{ text: '$\\ce{MgO}$', correct: true },
				{ text: 'they are about the same' }
			],
			explain:
				'$\\ce{Mg^2+}$ and $\\ce{O^2-}$ carry double charges and are small, so they attract far more strongly (about −3844 against −786 kJ/mol).'
		},
		{
			kind: 'choice',
			question: 'Why is the lattice energy of $\\ce{NaCl}$ more negative than that of $\\ce{KCl}$?',
			choices: [
				{ text: '$\\ce{K+}$ has a bigger charge' },
				{ text: '$\\ce{Na+}$ is smaller, so the ions get closer', correct: true },
				{ text: 'chlorine pulls harder on potassium' }
			],
			explain:
				'Same charges, but the smaller $\\ce{Na+}$ sits closer to $\\ce{Cl-}$, so the attraction is stronger.'
		}
	]
};

export default lesson;
