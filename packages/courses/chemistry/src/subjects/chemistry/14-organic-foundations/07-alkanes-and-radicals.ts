import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, circle, dot, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/07-alkanes-and-radicals.md
 * Bond enthalpies as in 11-thermodynamics/04-bond-enthalpy (kJ/mol): C–H 410,
 * Cl–Cl 242, H–Cl 431, C–C 350; C–Cl 340 from the same data booklet.
 * Photon energy per mole E = N_A h c / λ = 119 738 / λ(nm) kJ/mol.
 * Route A −21, route B +70, CH₃• + Cl₂ −98, overall −119.
 * `curly()` and `fishHook()` are built from `arc` (as in nucleophilic-addition).
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];

const spec = (atoms: Atom[], bonds: number[]): MoleculeSpec => ({
	els: atoms.map((a) => a[0]),
	xy: atoms.flatMap(([, x, y]) => [x, y]),
	bonds
});

/** Centre, radius and sweep of an arc from A to B bulging h to the right of travel. */
function arcThrough(ax: number, ay: number, bx: number, by: number, h: number) {
	const mx = (ax + bx) / 2;
	const my = (ay + by) / 2;
	const dx = bx - ax;
	const dy = by - ay;
	const d = Math.hypot(dx, dy);
	const nx = -dy / d;
	const ny = dx / d;
	const a = Math.abs(h);
	const s = Math.sign(h) || 1;
	const r = (d * d) / 4 / (2 * a) + a / 2;
	const cx = mx + nx * s * (a - r);
	const cy = my + ny * s * (a - r);
	const ang = (x: number, y: number) => (Math.atan2(-(y - cy), x - cx) * 180) / Math.PI;
	const norm = (t: number) => ((t % 360) + 360) % 360;
	const a0 = ang(ax, ay);
	const a1 = ang(bx, by);
	const ap = ang(mx + nx * h, my + ny * h);
	const ccw = norm(ap - a0) < norm(a1 - a0);
	const sweep = ccw ? norm(a1 - a0) : -norm(a0 - a1);
	return { cx, cy, r, a0, sweep };
}

/** A full curly arrow from (ax, ay) to (bx, by). */
function curly(
	ax: number,
	ay: number,
	bx: number,
	by: number,
	h: number,
	tone: 'accent' | 'muted' = 'accent'
): Entity {
	const { cx, cy, r, a0, sweep } = arcThrough(ax, ay, bx, by, h);
	return arc(cx, cy, r, a0, a0 + sweep, { arrow: true, tone });
}

/** A fish-hook arrow (one electron): the arc plus a single barb at the head. */
function fishHook(
	id: string,
	ax: number,
	ay: number,
	bx: number,
	by: number,
	h: number,
	side = 1
): Entities {
	const { cx, cy, r, a0, sweep } = arcThrough(ax, ay, bx, by, h);
	const t = ((a0 + sweep) * Math.PI) / 180;
	const dir = sweep > 0 ? 1 : -1;
	const tx = -Math.sin(t) * dir;
	const ty = -Math.cos(t) * dir;
	const k = (side * 30 * Math.PI) / 180;
	const bxv = -(tx * Math.cos(k) - ty * Math.sin(k));
	const byv = -(tx * Math.sin(k) + ty * Math.cos(k));
	return {
		[id]: arc(cx, cy, r, a0, a0 + sweep, { tone: 'accent' }),
		[`${id}b`]: segment(bx, by, bx + 12 * bxv, by + 12 * byv, { tone: 'accent' })
	};
}

// ── Step 1: two jars ───────────────────────────────────────────────────────
const GAS = '#b5c938';
function sun(cx: number, cy: number): Entities {
	const out: Entities = { sun: circle(cx, cy, 26, { tone: 'given', filled: true }) };
	for (let k = 0; k < 8; k++) {
		const a = (k * Math.PI) / 4;
		out[`ray${k}`] = segment(
			cx + 34 * Math.cos(a),
			cy + 34 * Math.sin(a),
			cx + 48 * Math.cos(a),
			cy + 48 * Math.sin(a),
			{ tone: 'given' }
		);
	}
	return out;
}

// ── Step 3: photon energy against bond enthalpies ──────────────────────────
const BONDS: [string, number][] = [
	['Cl–Cl', 242],
	['C–C', 350],
	['C–H', 410]
];
const photon = (nm: number) => Math.round(119738 / nm);
const colourOf = (nm: number) =>
	nm < 400
		? 'ultraviolet'
		: nm < 450
			? 'violet'
			: nm < 500
				? 'blue'
				: nm < 550
					? 'green'
					: nm < 600
						? 'yellow-green'
						: nm < 650
							? 'orange'
							: 'red';

function lightScene(nm: number) {
	const E = photon(nm);
	const ents: Entities = {};
	const broken: string[] = [];
	BONDS.forEach(([name, v], i) => {
		const y = 150 + 70 * i;
		const ok = E >= v;
		if (ok) broken.push(name);
		ents[`bl${i}`] = text(215, y, `${name} ${v}`, { size: 18, anchor: 'end' });
		ents[`bar${i}`] = rect(230, y - 15, v, 30, { tone: ok ? 'result' : 'muted', fill: 0.3 });
	});
	ents.line = segment(230 + E, 110, 230 + E, 330, { tone: 'accent', dashed: true, width: 3 });
	ents.lineL = text(Math.min(230 + E, 680), 95, `light: ${E} kJ/mol`, {
		size: 17,
		tone: 'accent'
	});
	ents.wl = text(400, 370, `wavelength: ${nm} nm (${colourOf(nm)})`, { size: 18 });
	ents.can = text(400, 405, `can break: ${broken.length ? broken.join(', ') : 'nothing'}`, {
		size: 18,
		tone: broken.length ? 'result' : 'muted'
	});
	return {
		scene: { entities: ents },
		metrics: {
			light: `${E} kJ/mol`,
			bond: broken.length ? broken[broken.length - 1]! : 'none',
			dh: '?'
		}
	};
}

// ── Step 4: a chlorine radical meets methane ───────────────────────────────
const methane = (cx: number, cy: number) =>
	molecule(
		0,
		0,
		spec(
			[
				['C', cx, cy],
				['H', cx, cy - 60],
				['H', cx - 60, cy],
				['H', cx, cy + 60],
				['H', cx + 60, cy]
			],
			[0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
		),
		{ mode: 'letters' }
	);
const clRadical = (x: number, y: number) =>
	molecule(x, y, spec([['Cl', 0, 0]], []), { mode: 'letters' });

function attackScene(revealed: boolean): Entities {
	const out: Entities = {
		ch4: methane(230, 220),
		clr: clRadical(370, 220),
		clDot: dot(350, 212, { r: 4.5, tone: 'blue' }),
		card: panel(
			470,
			110,
			300,
			revealed
				? ['$\\ce{CH4 + Cl^. -> CH3^. + HCl}$', 'a new radical: methyl']
				: ['7 outer electrons', '1 unpaired: wants a partner'],
			{ title: 'Chlorine radical', size: 18, ...(revealed ? { highlight: 1 } : {}) }
		)
	};
	if (revealed)
		Object.assign(
			out,
			fishHook('f1', 262, 212, 238, 204, 12, 1),
			fishHook('f2', 262, 228, 330, 230, 18, -1),
			fishHook('f3', 348, 205, 330, 214, 10, 1)
		);
	return out;
}

// ── Step 5: route A or B ───────────────────────────────────────────────────
function routeScene(route: string) {
	const isA = route !== 'B';
	return {
		scene: {
			entities: {
				tab: table(
					40,
					110,
					[
						['Bond', 'kJ/mol'],
						['C–H', '410'],
						['H–Cl', '431'],
						['C–Cl', '340'],
						['Cl–Cl', '242']
					],
					{ colW: 110, size: 18 }
				),
				card: panel(
					330,
					110,
					440,
					isA
						? [
								'$\\ce{CH4 + Cl^. -> CH3^. + HCl}$',
								'break C–H: +410',
								'make H–Cl: −431',
								'ΔH = −21 kJ/mol'
							]
						: [
								'$\\ce{CH4 + Cl^. -> CH3Cl + H^.}$',
								'break C–H: +410',
								'make C–Cl: −340',
								'ΔH = +70 kJ/mol'
							],
					{ title: isA ? 'Route A: takes H' : 'Route B: swaps in', size: 18, highlight: 3 }
				),
				verdict: text(550, 340, isA ? 'downhill: this one happens' : 'uphill: too costly', {
					size: 19,
					tone: isA ? 'result' : 'error'
				})
			}
		},
		metrics: { light: '—', bond: 'C–H', dh: isA ? '−21 kJ/mol' : '+70 kJ/mol' }
	};
}

// ── Step 6: the chain ──────────────────────────────────────────────────────
/** The two-radical loop; `s` scales it about (190, 230) for the recap. */
function loop(on: boolean, dx = 0, s = 1): Entities {
	const P = (x: number, y: number): [number, number] => [
		dx + 190 + (x - 190) * s,
		230 + (y - 230) * s
	];
	const tone = on ? 'accent' : 'muted';
	const [c1x, c1y] = P(190, 140);
	const [c2x, c2y] = P(190, 320);
	const [l1x, l1y] = P(150, 170);
	const [l2x, l2y] = P(150, 290);
	const [r1x, r1y] = P(230, 290);
	const [r2x, r2y] = P(230, 170);
	const [t1x, t1y] = P(80, 230);
	const [t2x, t2y] = P(300, 230);
	const sz = s < 1 ? 20 : 26;
	const lz = s < 1 ? 14 : 16;
	return {
		rClA: text(c1x, c1y, '$\\ce{Cl^.}$', { size: sz }),
		rMe: text(c2x, c2y, '$\\ce{CH3^.}$', { size: sz }),
		loopL: curly(l1x, l1y, l2x, l2y, 50 * s, tone),
		loopR: curly(r1x, r1y, r2x, r2y, 50 * s, tone),
		loopLt: text(t1x - 10 * s, t1y - 14 * s, '+ $\\ce{CH4}$', { size: lz, anchor: 'end' }),
		loopLb: text(t1x - 10 * s, t1y + 14 * s, 'out HCl', { size: lz, anchor: 'end' }),
		loopRt: text(t2x + 10 * s, t2y - 14 * s, '+ $\\ce{Cl2}$', { size: lz, anchor: 'start' }),
		loopRb: text(t2x + 10 * s, t2y + 14 * s, 'out $\\ce{CH3Cl}$', { size: lz, anchor: 'start' })
	};
}

function chainScene(stage: string) {
	const lines =
		stage === 'prop'
			? [
					'$\\ce{Cl^. + CH4 -> CH3^. + HCl}$',
					'$\\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$',
					'a radical in, a radical out'
				]
			: stage === 'term'
				? [
						'$\\ce{Cl^. + Cl^. -> Cl2}$',
						'$\\ce{CH3^. + Cl^. -> CH3Cl}$',
						'$\\ce{CH3^. + CH3^. -> C2H6}$',
						'two radicals in, none out'
					]
				: ['$\\ce{Cl2 -> 2Cl^.}$', 'light breaks Cl–Cl', 'makes the first radicals'];
	const title = stage === 'prop' ? 'Propagation' : stage === 'term' ? 'Termination' : 'Initiation';
	return {
		scene: {
			entities: {
				...loop(stage === 'prop'),
				card: panel(420, 90, 350, lines, { title, size: 18, highlight: lines.length - 1 })
			}
		},
		metrics:
			stage === 'prop'
				? { light: '—', bond: 'C–H, Cl–Cl', dh: '−21, −98 kJ/mol' }
				: stage === 'term'
					? { light: '—', bond: 'none', dh: '−242, −340, −350' }
					: { light: '—', bond: 'Cl–Cl', dh: '+242 kJ/mol' }
	};
}

// ── Step 8: further substitution ───────────────────────────────────────────
const ROW: [string, string, number][] = [
	['$\\ce{CH4}$', 'methane', 80],
	['$\\ce{CH3Cl}$', 'chloromethane', 245],
	['$\\ce{CH2Cl2}$', 'dichloromethane', 410],
	['$\\ce{CHCl3}$', 'trichloromethane', 570],
	['$\\ce{CCl4}$', 'tetrachloromethane', 720]
];
function rowScene(): Entities {
	const out: Entities = {};
	ROW.forEach(([f, n, x], i) => {
		out[`f${i}`] = text(x, 160, f, { size: 22 });
		out[`n${i}`] = text(x, i % 2 ? 235 : 205, n, { size: 15, tone: 'muted' });
		if (i > 0) {
			const x0 = ROW[i - 1]![2];
			out[`ar${i}`] = segment(x0 + 42, 160, x - 45, 160, { arrow: 'end' });
			out[`al${i}`] = text((x0 + x) / 2, 125, '+ $\\ce{Cl2}$', { size: 15 });
		}
	});
	out.t1 = text(400, 300, 'termination also makes a little ethane, $\\ce{C2H6}$', { size: 18 });
	out.t2 = text(400, 340, 'result: a mixture, separated by distillation', {
		size: 18,
		tone: 'result'
	});
	return out;
}

const RULES = [
	'Alkanes: strong, barely polar bonds',
	'Light breaks Cl–Cl: initiation',
	'Propagation: radical in, radical out',
	'Termination: two radicals join',
	'Overall: $\\ce{CH4 + Cl2 -> CH3Cl + HCl}$',
	'Gives a mixture of products'
];

const lesson: LessonInput = {
	id: 'alkanes-and-radicals',
	title: 'Alkanes and free-radical substitution',
	summary:
		'Methane and chlorine can sit together in the dark for days, yet react within minutes in sunlight. Follow the radicals that light sets loose.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['curly-arrows'],
	metrics: [
		{ key: 'light', label: 'Light' },
		{ key: 'bond', label: 'Bond' },
		{ key: 'dh', label: 'ΔH' }
	],
	goals: [
		{ text: 'Explain why alkanes are so unreactive', step: 2 },
		{ text: 'Explain why light is needed: it must break the weakest bond, Cl–Cl', step: 3 },
		{ text: 'Decide with bond enthalpies which way a chlorine radical attacks methane', step: 5 },
		{ text: 'Write the initiation, propagation and termination steps', step: 6 },
		{ text: 'Explain why the reaction gives a mixture of products', step: 8 }
	],
	steps: [
		{
			short: 'Light or dark',
			chapter: 'problem',
			title: 'Why does this mixture need light?',
			body: [
				'Fill two jars with methane and chlorine. Keep one in the dark: days later it is still yellow-green. Put the other in sunlight: the colour fades within minutes, and misty hydrogen chloride forms.',
				'Methane is famous for ignoring most chemicals. <b>What does the light do that the dark can’t?</b>'
			],
			callout: {
				kind: 'warn',
				text: 'Chlorine is poisonous, and the mixture can react violently in bright light. This is a demonstration for a fume cupboard, with small amounts and a trained teacher. Here you study it on paper.'
			},
			changes: ['+ two jars of methane and chlorine', '+ one in the dark, one in sunlight'],
			metrics: { light: '?', bond: '?', dh: '?' },
			scene: {
				entities: {
					dark: rect(130, 140, 140, 180, { tone: 'ink', fill: 0.25 }),
					jarL: glass('jar', 200, 300, { fill: 0.95, liquid: GAS, liquidAlpha: 0.55 }),
					jarR: glass('jar', 560, 300, { fill: 0.95, liquid: GAS, liquidAlpha: 0.1 }),
					...sun(690, 110),
					lL: text(200, 345, 'kept in the dark', { size: 18 }),
					lL2: text(200, 375, 'still green after days', { size: 17, tone: 'muted' }),
					lR: text(560, 345, 'in sunlight', { size: 18 }),
					lR2: text(560, 375, 'green fades in minutes', { size: 17, tone: 'result' }),
					q: text(380, 220, '?', { size: 44, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Why alkanes sit still',
			chapter: 'insight',
			title: 'Nothing for a reagent to grab',
			body: [
				'Alkanes contain only C–C and C–H single bonds. Both are strong, and carbon and hydrogen pull on electrons almost equally (2.5 against 2.1), so there is no δ+ or δ− for a reagent to aim at.',
				'With no lone pairs and no π bond, alkanes give a nucleophile nothing to attack and an electrophile nothing to take. They burn, and they react with <b>radicals</b>, which need no charges at all.'
			],
			callout: {
				kind: 'concept',
				text: 'Alkanes used to be called paraffins, from Latin for “too little affinity”: they react with very little.'
			},
			changes: ['− the jars and sun', '+ methane', '+ a card of reasons'],
			metrics: { light: '?', bond: 'C–H 410', dh: '?' },
			scene: {
				entities: {
					meth: molecule(200, 220, 'methane', { mode: 'ball', r: 22 }),
					methL: text(200, 340, 'methane, $\\ce{CH4}$', { size: 18 }),
					card: panel(
						400,
						100,
						370,
						[
							'C–H bonds: strong, 410 kJ/mol',
							'C 2.5, H 2.1: barely polar',
							'no lone pairs, no π bond',
							'nothing for a nucleophile or electrophile'
						],
						{ title: 'Why alkanes are unreactive', size: 17 }
					)
				}
			}
		},
		{
			short: 'Light as energy',
			chapter: 'explore',
			title: 'Which bond can the light break?',
			body: [
				'Light comes in packets called photons. One mole of photons carries $E = \\tfrac{N_A hc}{\\lambda}$, about 120,000 kJ/mol divided by the wavelength in nm. Shorter wavelength, more energy.',
				'Slide the wavelength down from red light. Nothing breaks until the photons reach <b>242 kJ/mol</b>, the Cl–Cl bond enthalpy, below about 495 nm. Breaking a C–H bond would need ultraviolet below about 292 nm.'
			],
			callout: {
				kind: 'insight',
				text: 'Sunlight at the ground has almost no light below about 290 nm, so it splits Cl–Cl but leaves C–H alone. Each $\\ce{Cl2}$ splits homolytically: $\\ce{Cl2 -> 2Cl^.}$.'
			},
			changes: [
				'− methane and card',
				'+ three bond-enthalpy bars',
				'+ a light-energy line',
				'+ a wavelength slider'
			],
			metrics: lightScene(600).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'nm', label: 'Wavelength (nm)', min: 250, max: 700, step: 50, value: 600 }
				]
			},
			scene: lightScene(600).scene,
			live: (v) => {
				const nm = Math.max(250, Math.min(700, Math.round((Number(v.nm) || 600) / 50) * 50));
				return lightScene(nm);
			}
		},
		{
			short: 'Radical meets methane',
			chapter: 'predict',
			title: 'What does a chlorine radical do to methane?',
			body: [
				'Sunlight has made chlorine radicals, $\\ce{Cl^.}$. One bumps into a methane molecule. Its unpaired electron needs a partner. What happens?'
			],
			revealBody: [
				'<b>It takes a hydrogen atom.</b> The C–H bond breaks homolytically: one electron pairs with the chlorine’s to make H–Cl; the other stays on the carbon. That leaves a <b>methyl radical</b>, $\\ce{CH3^.}$, with its own unpaired electron.'
			],
			callout: {
				kind: 'concept',
				text: '“Substitution” means one atom swaps for another. Overall a Cl will replace an H, but not in one move, as the next step shows.'
			},
			changes: [
				'− the bars',
				'+ methane and a chlorine radical',
				'+ a card',
				'~ (after you answer) three fish-hook arrows'
			],
			metrics: { light: '—', bond: 'C–H', dh: '?' },
			predict: {
				question: 'When $\\ce{Cl^.}$ hits $\\ce{CH4}$, what forms?',
				choices: [
					{ text: '$\\ce{CH3^.}$ and HCl: it pulls off a hydrogen atom', correct: true },
					{
						text: '$\\ce{CH3Cl}$ and $\\ce{H^.}$: it swaps straight in for a hydrogen',
						hint: 'Compare the bonds: making C–Cl gives back 340 kJ/mol, less than the 410 that breaking C–H costs. The next step shows the numbers.'
					},
					{
						text: 'Nothing: methane is unreactive',
						hint: 'Methane ignores charged reagents, but a radical is hungry enough to pull off an H atom.'
					}
				]
			},
			scene: { entities: attackScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: attackScene(true) } } : {})
		},
		{
			short: 'Which swap wins?',
			chapter: 'derive',
			title: 'Bond enthalpies pick the route',
			body: [
				'Each route breaks one C–H bond (410 kJ/mol in) and makes one new bond. Route A makes H–Cl, giving back 431, so ΔH = 410 − 431 = <b>−21 kJ/mol</b>. Route B makes C–Cl, giving back only 340: ΔH = <b>+70 kJ/mol</b>.',
				'Route A gives out energy; route B would need 70 kJ/mol more. So the radical takes a hydrogen atom, as you saw. Switch between the routes to compare.'
			],
			callout: {
				kind: 'tip',
				text: 'These are the same average bond enthalpies as in the bond-enthalpy lesson: ΔH = bonds broken − bonds made.'
			},
			changes: [
				'− methane and the radical',
				'+ bond-enthalpy table',
				'+ a switch: route A or B',
				'+ working card'
			],
			metrics: routeScene('A').metrics,
			interact: {
				kind: 'toggle',
				key: 'route',
				label: 'Route',
				value: 'A',
				options: [
					{ value: 'A', label: 'A: takes H' },
					{ value: 'B', label: 'B: swaps in' }
				]
			},
			scene: routeScene('A').scene,
			live: (v) => routeScene(String(v.route))
		},
		{
			short: 'A chain reaction',
			chapter: 'explore',
			title: 'Start, keep going, stop',
			body: [
				'The methyl radical is hungry too. It pulls a Cl atom off a $\\ce{Cl2}$ molecule, making chloromethane, $\\ce{CH3Cl}$, and a new $\\ce{Cl^.}$, which attacks the next methane. Round and round the loop it goes.',
				'Use the switch to see the three stages: <b>initiation</b> makes radicals, <b>propagation</b> uses one radical and makes another, <b>termination</b> joins two radicals and ends a chain.'
			],
			callout: {
				kind: 'insight',
				text: 'Because propagation hands the radical on, one photon can start a chain that turns thousands of methane molecules into chloromethane.'
			},
			changes: [
				'− the table and card',
				'+ the radical loop',
				'+ a switch: three stages',
				'+ equations card'
			],
			metrics: chainScene('init').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'init',
				options: [
					{ value: 'init', label: 'Initiation' },
					{ value: 'prop', label: 'Propagation' },
					{ value: 'term', label: 'Termination' }
				]
			},
			scene: chainScene('init').scene,
			live: (v) => chainScene(String(v.stage))
		},
		{
			short: 'Adding the loop',
			chapter: 'prove',
			title: 'The radicals cancel out',
			body: [
				'Add the two propagation steps. Each radical is made in one step and used in the other, so they cancel. What is left is the overall equation: $\\ce{CH4 + Cl2 -> CH3Cl + HCl}$. One H has been substituted by one Cl.',
				'The ΔH values add too: −21 + (−98) = <b>−119 kJ/mol</b>. Working from the overall equation gives the same: break C–H and Cl–Cl (652 in), make C–Cl and H–Cl (771 out).'
			],
			callout: {
				kind: 'concept',
				text: 'The radicals are like a relay baton: handed on, never used up. That is why they never appear in the overall equation.'
			},
			changes: ['− the loop and card', '+ the propagation steps added up'],
			metrics: { light: '—', bond: 'C–H, Cl–Cl', dh: '−119 kJ/mol' },
			scene: {
				entities: {
					sum: panel(
						60,
						70,
						680,
						[
							'$\\ce{Cl^. + CH4 -> CH3^. + HCl}$    ΔH = −21',
							'$\\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$    ΔH = −98',
							'$\\ce{Cl^.}$ and $\\ce{CH3^.}$ appear on both sides: cancel',
							'$\\ce{CH4 + Cl2 -> CH3Cl + HCl}$    ΔH = −119',
							'check: (410 + 242) − (340 + 431) = −119'
						],
						{ title: 'Add the two propagation steps', size: 19, lineH: 38, highlight: 3 }
					),
					words: text(400, 340, 'methane + chlorine → chloromethane + hydrogen chloride', {
						size: 18,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Not one product',
			chapter: 'insight',
			title: 'The swapping doesn’t stop at one',
			body: [
				'Chloromethane still has C–H bonds, so a chlorine radical can attack it too, and again, and again. Each swap breaks C–H and Cl–Cl and makes C–Cl and H–Cl: about −119 kJ/mol every time.',
				'So the jar ends up with a <b>mixture</b>: chloromethane, dichloromethane, trichloromethane (chloroform) and tetrachloromethane, plus traces of ethane from termination.'
			],
			callout: {
				kind: 'warn',
				text: 'Free-radical substitution does not stop neatly after one swap. Using a large excess of methane makes chloromethane the main product, because a radical is then far more likely to meet methane than chloromethane.'
			},
			changes: ['− the working card', '+ the chain of further substitutions', '+ the mixture'],
			metrics: { light: '—', bond: 'C–H', dh: '−119 kJ/mol each' },
			scene: { entities: rowScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Alkanes are unreactive: strong, barely polar C–C and C–H bonds, no lone pairs, no π bond.</li><li>Light with at least 242 kJ/mol per mole of photons splits Cl–Cl homolytically: <b>initiation</b>.</li><li><b>Propagation</b>: $\\ce{Cl^. + CH4 -> CH3^. + HCl}$, then $\\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$. The radical is handed on.</li><li><b>Termination</b>: two radicals join and the chain stops.</li><li>Overall $\\ce{CH4 + Cl2 -> CH3Cl + HCl}$, ΔH ≈ −119 kJ/mol, but further substitution gives a <b>mixture</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: alkenes, whose π bond is an easy target, so they add things across the double bond instead of swapping atoms.'
			},
			changes: ['− the row of products', '+ the radical loop, small', '+ recap card'],
			metrics: { light: '242 kJ/mol needed', bond: 'Cl–Cl first', dh: '−119 kJ/mol' },
			scene: {
				entities: {
					...loop(true, -20, 0.75),
					rules: panel(350, 60, 420, RULES, { title: 'Free-radical substitution', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which step of the methane–chlorine reaction is a termination step?',
			choices: [
				{ text: '$\\ce{Cl2 -> 2Cl^.}$' },
				{ text: '$\\ce{Cl^. + CH4 -> CH3^. + HCl}$' },
				{ text: '$\\ce{CH3^. + Cl^. -> CH3Cl}$', correct: true },
				{ text: '$\\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$' }
			],
			explain:
				'Termination joins two radicals and makes none, so the chain stops. The first is initiation; the other two are propagation.'
		},
		{
			kind: 'number',
			question:
				'Using $E \\approx 120{,}000 \\div \\lambda$ (λ in nm), how much energy does one mole of violet 400 nm photons carry?',
			answer: 300,
			tolerance: 1,
			unit: 'kJ/mol',
			explain:
				'$120{,}000 \\div 400 = 300$ kJ/mol: more than the 242 kJ/mol needed to split Cl–Cl, but too little to break C–H.'
		},
		{
			kind: 'choice',
			question: 'Why does the jar end up with a mixture of chloromethanes, not only chloromethane?',
			choices: [
				{
					text: 'Chloromethane still has C–H bonds, so chlorine radicals attack it too',
					correct: true
				},
				{ text: 'Light breaks C–Cl bonds as well as Cl–Cl bonds' },
				{ text: 'Methane has several different kinds of hydrogen' },
				{ text: 'Termination steps make the extra chlorine products' }
			],
			explain:
				'Each swap of H for Cl leaves a molecule that may still have C–H bonds, so the substitution goes on: dichloromethane, trichloromethane and so on.'
		}
	]
};

export default lesson;
