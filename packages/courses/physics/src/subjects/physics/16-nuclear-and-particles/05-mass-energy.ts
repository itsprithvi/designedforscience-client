import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	grid,
	panel,
	plot,
	point,
	polygon,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/05-mass-energy.md
 * No physics kit yet: the top-pan balance is a polygon stand, a tilted
 * segment beam and polygon pans on segment posts; nucleons are counters
 * (protons red with "+", neutrons muted) as in the module's first lessons.
 * The binding-energy curve is a `plot` through 28 measured nuclei.
 *
 * c = 3.00e8 m/s, 1 u = 1.66e-27 kg, 1 MeV = 1.6e-13 J, 1 u ↔ 931.5 MeV.
 * Helium-4: parts 4.031882 u, nucleus 4.001505 u, missing 0.030377 u (0.75%),
 * 28.3 MeV, 7.07 MeV per nucleon. 1 g → 9.0e13 J = 2,000 t of petrol (45 MJ/kg).
 */

type Entities = Record<string, Entity>;

/** Helium-4 as a 2 × 2 block: protons on one diagonal. Ids `${id}0…3`. */
function helium(id: string, cx: number, cy: number, r = 14): Entities {
	const d = r + 1;
	const pos: [number, number, boolean][] = [
		[-d, -d, true],
		[d, -d, false],
		[-d, d, false],
		[d, d, true]
	];
	const out: Entities = {};
	pos.forEach(([dx, dy, p], i) => {
		out[`${id}${i}`] = counter(cx + dx, cy + dy, {
			r,
			tone: p ? 'error' : 'muted',
			...(p ? { text: '+' } : {})
		});
	});
	return out;
}

/** Four free nucleons in a row, protons first. Ids `${id}0…3`. */
function row(id: string, x0: number, y: number, gap: number, r = 14): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++) {
		const p = i < 2;
		out[`${id}${i}`] = counter(x0 + i * gap, y, {
			r,
			tone: p ? 'error' : 'muted',
			...(p ? { text: '+' } : {})
		});
	}
	return out;
}

// ── steps 1–2: the balance ─────────────────────────────────────────────────
const PIV = { x: 300, y: 170 };
const ARM = 170;
const TILT = (8 * Math.PI) / 180;
const LEFT = { x: PIV.x - ARM * Math.cos(TILT), y: PIV.y + ARM * Math.sin(TILT) };
const RIGHT = { x: PIV.x + ARM * Math.cos(TILT), y: PIV.y - ARM * Math.sin(TILT) };

function pan(id: string, x: number, beamY: number): Entities {
	const top = beamY - 40;
	return {
		[`${id}Post`]: segment(x, beamY, x, top, { width: 3 }),
		[`${id}Pan`]: polygon([x - 70, top - 8, x + 70, top - 8, x + 60, top, x - 60, top], {
			tone: 'muted',
			fill: 0.5
		})
	};
}

function balance(missing: string, energy: boolean): Entities {
	const lTop = LEFT.y - 48;
	const rTop = RIGHT.y - 48;
	return {
		stand: polygon([PIV.x, PIV.y, PIV.x - 45, 330, PIV.x + 45, 330], {
			tone: 'muted',
			fill: 0.35
		}),
		base: segment(PIV.x - 90, 332, PIV.x + 90, 332, { width: 4 }),
		beam: segment(LEFT.x, LEFT.y, RIGHT.x, RIGHT.y, { width: 5 }),
		...pan('pl', LEFT.x, LEFT.y),
		...pan('pr', RIGHT.x, RIGHT.y),
		...row('fr', LEFT.x - 45, lTop - 15, 30),
		...helium('he', RIGHT.x, rTop - 30),
		lblL: text(LEFT.x, 380, '2 protons + 2 neutrons', { size: 16 }),
		lblR: text(RIGHT.x, 380, 'helium-4 nucleus', { size: 16 }),
		...(energy
			? {
					eArrow: segment(RIGHT.x + 40, rTop - 30, 580, rTop - 30, {
						tone: 'accent',
						width: 3,
						arrow: 'end'
					}),
					eL1: text(660, 48, 'energy out', { size: 16, tone: 'accent' }),
					eL2: text(660, 72, '(gamma rays)', { size: 15, tone: 'muted' })
				}
			: {}),
		masses: panel(565, 150, 210, ['4 parts: 4.0319 u', 'nucleus: 4.0015 u', missing], {
			title: 'Masses',
			size: 17,
			...(missing !== 'missing: ?' ? { highlight: 2 } : {})
		})
	};
}

// ── step 3: E = mc² ────────────────────────────────────────────────────────
function energyScene(g: number) {
	const j = (g * 0.9).toFixed(1);
	const exp = g === 1 ? 13 : 14;
	const mant = g === 1 ? '9.0' : j;
	return {
		scene: {
			entities: {
				m: counter(95, 210, { r: 22, tone: 'given', text: `${g} g` }),
				mL1: text(95, 262, `mass: ${g} g`, { size: 17 }),
				mL2: text(95, 288, g === 1 ? '(a paper clip)' : `(${g} paper clips)`, {
					size: 15,
					tone: 'muted'
				}),
				arr: segment(135, 210, 222, 210, { width: 3, arrow: 'end' }),
				arrL: text(178, 185, '$\\times c^2$', { size: 18 }),
				dots: grid(238, 80, 10, 10, { cell: 26, dots: true, shaded: 20 * g, tone: 'accent' }),
				dotsL: text(368, 370, 'each dot: 100 tonnes of petrol', { size: 16 }),
				work: panel(
					520,
					100,
					255,
					[
						'$E = mc^2$',
						`$m$ = ${g} g = ${(g / 1000).toFixed(3)} kg`,
						`$E = ${mant} \\times 10^{${exp}}$ J`,
						`= ${(2000 * g).toLocaleString('en-US')} t of petrol`
					],
					{ size: 16, highlight: 2 }
				)
			}
		},
		metrics: { nuc: 'helium-4', dm: '0.0304 u', be: '?', per: '?' }
	};
}

// ── step 6: the binding-energy curve ───────────────────────────────────────
const F: Frame = { x: 70, y: 60, w: 440, h: 300, xmin: 0, xmax: 240, ymin: 0, ymax: 10 };

/** Binding energy per nucleon (MeV) of 28 measured nuclei, by nucleon number. */
const CURVE: [number, number][] = [
	[2, 1.112],
	[3, 2.827],
	[4, 7.074],
	[6, 5.332],
	[7, 5.606],
	[9, 6.463],
	[11, 6.928],
	[12, 7.68],
	[14, 7.476],
	[16, 7.976],
	[19, 7.779],
	[20, 8.032],
	[24, 8.261],
	[28, 8.448],
	[32, 8.493],
	[40, 8.551],
	[56, 8.79],
	[64, 8.736],
	[84, 8.717],
	[90, 8.71],
	[120, 8.505],
	[138, 8.393],
	[142, 8.346],
	[184, 8.005],
	[197, 7.916],
	[208, 7.868],
	[235, 7.591],
	[238, 7.57]
];

type Nuc = {
	a: number;
	name: string;
	dm: string;
	be: string;
	per: string;
	pos: 'ne' | 'nw' | 'se';
};
const NUCLEI: Nuc[] = [
	{ a: 2, name: 'hydrogen-2', dm: '0.0024 u', be: '2.2 MeV', per: '1.1 MeV', pos: 'ne' },
	{ a: 4, name: 'helium-4', dm: '0.0304 u', be: '28.3 MeV', per: '7.1 MeV', pos: 'ne' },
	{ a: 12, name: 'carbon-12', dm: '0.0989 u', be: '92 MeV', per: '7.7 MeV', pos: 'se' },
	{ a: 16, name: 'oxygen-16', dm: '0.137 u', be: '128 MeV', per: '8.0 MeV', pos: 'se' },
	{ a: 56, name: 'iron-56', dm: '0.528 u', be: '492 MeV', per: '8.8 MeV', pos: 'ne' },
	{ a: 138, name: 'barium-138', dm: '1.24 u', be: '1,158 MeV', per: '8.4 MeV', pos: 'ne' },
	{ a: 208, name: 'lead-208', dm: '1.76 u', be: '1,636 MeV', per: '7.9 MeV', pos: 'nw' },
	{ a: 235, name: 'uranium-235', dm: '1.92 u', be: '1,784 MeV', per: '7.6 MeV', pos: 'nw' }
];
const perOf = (a: number) => CURVE.find(([x]) => x === a)![1];

function curveBase(): Entities {
	return {
		ax: axes(F, {
			xstep: 40,
			ystep: 2,
			xlabel: 'nucleons in the nucleus',
			ylabel: 'MeV per nucleon'
		}),
		curve: plot(
			F,
			CURVE.flatMap(([a, b]) => [a, b]),
			{ tone: 'blue', width: 2.5 }
		)
	};
}

function curveScene(a: number) {
	const n = NUCLEI.find((q) => q.a === a) ?? NUCLEI[1]!;
	return {
		scene: {
			entities: {
				...curveBase(),
				pick: point(F, n.a, perOf(n.a), {
					tone: 'result',
					r: 7,
					label: n.name,
					labelPos: n.pos
				}),
				info: panel(
					545,
					110,
					230,
					[n.name, `nucleons: ${n.a}`, `total: ${n.be}`, `per nucleon: ${n.per}`],
					{ title: 'This nucleus', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { nuc: n.name, dm: n.dm, be: n.be, per: n.per }
	};
}

const DONE = { nuc: 'helium-4', dm: '0.0304 u', be: '28.3 MeV', per: '7.1 MeV' };

const lesson: LessonInput = {
	id: 'mass-energy',
	title: 'E = mc² and binding energy',
	summary:
		'A helium nucleus weighs less than the four particles it is made of. The missing mass is the key to every nuclear power station and every star.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['isotopes', 'kinetic-energy'],
	metrics: [
		{ key: 'nuc', label: 'Nucleus' },
		{ key: 'dm', label: 'Missing mass' },
		{ key: 'be', label: 'Binding energy' },
		{ key: 'per', label: 'Per nucleon' }
	],
	goals: [
		{ text: 'Say where the missing mass of a nucleus goes', step: 2 },
		{ text: 'Use $E = mc^2$ to turn a mass into an energy', step: 3 },
		{ text: 'Turn a mass defect in u into a binding energy in MeV', step: 4 },
		{
			text: 'Read the binding-energy-per-nucleon curve and explain why nuclei near iron are at the top',
			step: 6
		}
	],
	steps: [
		{
			short: 'A lighter nucleus',
			chapter: 'problem',
			title: 'Why is the nucleus lighter than its parts?',
			body: [
				'A helium-4 nucleus is made of <b>2 protons and 2 neutrons</b>, held tightly together. Weigh the four particles one by one and add them up: 4.0319 u. Now weigh the helium nucleus they make: 4.0015 u.',
				'The nucleus is <b>lighter than its parts</b>. The same four particles, yet some mass has gone. Where did it go?'
			],
			callout: {
				kind: 'concept',
				text: '1 u (one atomic mass unit) is $1.66 \\times 10^{-27}$ kg, about the mass of one proton or one neutron.'
			},
			changes: [
				'+ a balance',
				'+ 2 protons and 2 neutrons on one pan',
				'+ a helium-4 nucleus on the other'
			],
			metrics: { nuc: 'helium-4', dm: '?', be: '?', per: '?' },
			scene: { entities: balance('missing: ?', false) }
		},
		{
			short: 'Where did it go?',
			chapter: 'predict',
			title: 'Where did the missing mass go?',
			body: [
				'$4.0319 - 4.0015 = 0.0304$ u is missing. That is 0.75% of the mass, far too much to be a mistake. What happened to it?'
			],
			revealBody: [
				'When the four particles pull together, they <b>give out energy</b>: a burst of gamma rays and fast motion. That energy carries the missing mass away.',
				'<b>Energy has mass.</b> Lose energy, and you lose mass. The missing mass is called the <b>mass defect</b>.'
			],
			changes: ['~ the missing mass: 0.0304 u', '~ (after you answer) energy leaves the nucleus'],
			metrics: { nuc: 'helium-4', dm: '0.0304 u', be: '?', per: '?' },
			predict: {
				question: 'Where did the 0.0304 u go?',
				choices: [
					{
						text: 'A tiny piece broke off and flew away',
						hint: 'Count the particles: 2 protons and 2 neutrons go in, and all four are in the nucleus. Nothing is left over.'
					},
					{
						text: 'Nowhere: mass can’t vanish, so the measurement is wrong',
						hint: 'These masses are measured to better than one part in a million. The 0.75% gap is real, and it is the same every time.'
					},
					{ text: 'It left as energy when the particles pulled together', correct: true },
					{
						text: 'Squeezed close, the particles take less room, so they weigh less',
						hint: 'Mass doesn’t depend on how much room a thing takes. A squashed sponge weighs the same as a fluffy one.'
					}
				]
			},
			scene: { entities: balance('missing: 0.0304 u (0.75%)', false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: balance('missing: 0.0304 u (0.75%)', true) } } : {}
		},
		{
			short: 'E = mc²',
			chapter: 'explore',
			title: 'How much energy is in a little mass?',
			body: [
				'In 1905, Albert Einstein worked out how much energy goes with a mass: <b>$E = mc^2$</b>. Here $c$ is the speed of light, $3.00 \\times 10^8$ m/s.',
				'$c^2 = 9 \\times 10^{16}\\ \\text{m}^2/\\text{s}^2$ is enormous, so a tiny mass is a <b>huge energy</b>. Drag the slider. One gram, a paper clip’s worth, matches burning 2,000 tonnes of petrol.'
			],
			callout: {
				kind: 'insight',
				text: 'It works for every energy, not only nuclear. Heat a cup of chai and it gets heavier by about $6.5 \\times 10^{-13}$ kg: far too little to weigh, but real.'
			},
			changes: ['− the balance', '+ a mass and its energy, with a mass slider'],
			metrics: energyScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'g', label: 'Mass (g)', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: energyScene(1).scene,
			live: (v) => energyScene(Math.round(Number(v.g)))
		},
		{
			short: 'From u to MeV',
			chapter: 'derive',
			title: 'How much energy is 1 u?',
			body: [
				'Use $E = mc^2$ on one atomic mass unit. It comes to $1.49 \\times 10^{-10}$ J, which is about 930 MeV. With more exact constants: <b>1 u of mass is 931.5 MeV of energy</b>.',
				'So helium’s missing 0.0304 u is $0.0304 \\times 931.5 = 28.3$ MeV. This is helium’s <b>binding energy</b>: the energy given out when the nucleus forms.'
			],
			callout: {
				kind: 'concept',
				text: 'Units check: $\\text{kg} \\times (\\text{m/s})^2 = \\text{kg m}^2/\\text{s}^2 = \\text{J}$. And 1 MeV $= 1.6 \\times 10^{-13}$ J, as in the gold-foil lesson.'
			},
			changes: ['− mass slider and dots', '+ helium’s missing mass', '+ working: u to MeV'],
			metrics: { nuc: 'helium-4', dm: '0.0304 u', be: '28.3 MeV', per: '?' },
			scene: {
				entities: {
					...helium('he', 100, 200),
					heL: text(100, 262, 'missing: 0.0304 u', { size: 16 }),
					arr: segment(140, 200, 235, 200, { tone: 'result', width: 3, arrow: 'end' }),
					res: text(292, 200, '28.3 MeV', { size: 20, tone: 'result', bold: true }),
					work: panel(
						360,
						100,
						415,
						[
							'$1\\ \\text{u} = 1.66 \\times 10^{-27}$ kg',
							'$E = (1.66 \\times 10^{-27})(3.00 \\times 10^8)^2$',
							'$= 1.49 \\times 10^{-10}$ J ≈ 930 MeV',
							'exact constants give 931.5 MeV',
							'helium: $0.0304 \\times 931.5 = 28.3$ MeV'
						],
						{ title: 'One u of mass', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Pay it back',
			chapter: 'insight',
			title: 'Binding energy: the price of pulling apart',
			body: [
				'To pull the helium nucleus apart, you must <b>put the 28.3 MeV back</b>. Then the four free particles weigh 0.0304 u more than the nucleus did.',
				'Share it out: $28.3 \\div 4 = 7.1$ MeV for each proton or neutron (each <b>nucleon</b>). This <b>binding energy per nucleon</b> says how tightly each particle is held.'
			],
			callout: {
				kind: 'warn',
				text: 'Binding energy is not energy stored in the nucleus, waiting to come out. The nucleus gave it away when it formed. More binding energy means a lighter, more tightly held nucleus.'
			},
			changes: [
				'+ the four particles pulled apart',
				'+ energy you must put in',
				'+ per-nucleon working'
			],
			metrics: DONE,
			scene: {
				entities: {
					...helium('he', 100, 150),
					heL: text(100, 212, 'bound: 4.0015 u', { size: 16 }),
					arr: segment(150, 150, 410, 150, {
						tone: 'error',
						width: 3,
						arrow: 'end',
						label: 'put in 28.3 MeV'
					}),
					...row('fr', 470, 150, 90),
					frL: text(605, 212, 'free: 4.0319 u', { size: 16 }),
					work: panel(
						140,
						265,
						520,
						['binding energy per nucleon', '$= 28.3\\ \\text{MeV} \\div 4 = 7.1$ MeV'],
						{ size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'The curve',
			chapter: 'explore',
			title: 'Which nucleus holds on tightest?',
			body: [
				'Here is the binding energy per nucleon for nuclei of every size. Drag the slider from tiny hydrogen-2 to huge uranium-235.',
				'It climbs steeply through the light nuclei, peaks near <b>iron</b> (iron-56: 8.8 MeV), then falls slowly. Nuclei near iron hold their particles the most tightly; very light and very heavy ones hold them less tightly.'
			],
			callout: {
				kind: 'tip',
				text: 'Helium-4 sits well above its neighbours: for its size it is unusually tightly bound. That is why alpha particles are helium nuclei.'
			},
			changes: [
				'− the helium pictures',
				'+ the binding-energy curve',
				'+ slider: choose a nucleus'
			],
			metrics: curveScene(4).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'a',
						label: 'Nucleons',
						min: 2,
						max: 235,
						value: 4,
						snaps: [2, 4, 12, 16, 56, 138, 208, 235]
					}
				]
			},
			scene: curveScene(4).scene,
			live: (v) => curveScene(Number(v.a))
		},
		{
			short: 'Climb to iron',
			chapter: 'insight',
			title: 'Two ways to get energy out',
			body: [
				'Any change that moves nucleons <b>up the curve</b> makes them more tightly held. The new nuclei weigh less, and the lost mass comes out as energy.',
				'Split a heavy nucleus like uranium into two middle-sized ones: <b>fission</b>. Join two light nuclei like hydrogen into a bigger one: <b>fusion</b>. Either way you climb towards iron.'
			],
			callout: {
				kind: 'insight',
				text: 'Fusion powers the Sun. It turns about $4 \\times 10^9$ kg of mass into energy every second, and has done so for 4.6 billion years.'
			},
			changes: ['− the slider', '+ arrows: fission and fusion', '+ summary panel'],
			metrics: DONE,
			scene: {
				entities: {
					...curveBase(),
					pH: point(F, 2, 1.112, { tone: 'teal', r: 6, label: 'hydrogen-2', labelPos: 'ne' }),
					pFe: point(F, 56, 8.79, { tone: 'result', r: 6, label: 'iron-56', labelPos: 'ne' }),
					pU: point(F, 235, 7.591, { tone: 'accent', r: 6, label: 'uranium-235', labelPos: 'nw' }),
					fis: segment(470, 190, 300, 165, { tone: 'accent', width: 3, arrow: 'end' }),
					fisL: text(385, 215, 'fission: split', { size: 16, tone: 'accent', bold: true }),
					fus: segment(110, 300, 150, 175, { tone: 'teal', width: 3, arrow: 'end' }),
					fusL: text(165, 285, 'fusion: join', {
						size: 16,
						tone: 'teal',
						bold: true,
						anchor: 'start'
					}),
					sum: panel(
						525,
						80,
						250,
						[
							'Heavy nucleus splits: fission',
							'Light nuclei join: fusion',
							'Both climb towards iron',
							'Tighter → less mass',
							'Lost mass → energy out'
						],
						{ size: 15, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A nucleus is <b>lighter than its separate parts</b>: the mass defect.</li><li>The missing mass left as energy when the nucleus formed: <b>$E = mc^2$</b>.</li><li>1 u of mass is 931.5 MeV of energy. Helium-4: 0.0304 u → 28.3 MeV.</li><li><b>Binding energy</b> is what you must put in to pull a nucleus apart. Divided by the nucleons, it shows how tightly each one is held.</li><li>Binding energy per nucleon peaks near <b>iron</b>: splitting heavy nuclei or joining light ones releases energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: fission and fusion. How a power station splits uranium, and how the Sun joins hydrogen.'
			},
			changes: ['− the curve', '+ E = mc² and the helium nucleus', '+ recap card'],
			metrics: DONE,
			scene: {
				entities: {
					big: text(165, 120, '$E = mc^2$', { size: 44 }),
					conv: text(165, 190, '1 u ↔ 931.5 MeV', { size: 20, tone: 'result' }),
					...helium('he', 165, 290, 18),
					rules: panel(
						330,
						80,
						445,
						[
							'A nucleus is lighter than its parts',
							'Missing mass left as energy: $E = mc^2$',
							'1 u of mass = 931.5 MeV',
							'Binding energy: to pull it apart',
							'Nuclei near iron hold on tightest'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A nucleus is 0.010 u lighter than its separate protons and neutrons. Its binding energy, in MeV to 1 decimal place?',
			answer: 9.3,
			tolerance: 0.06,
			unit: 'MeV',
			explain: '1 u is 931.5 MeV, so $0.010 \\times 931.5 = 9.3$ MeV.'
		},
		{
			kind: 'choice',
			question: 'Compared with the total mass of its separate protons and neutrons, a nucleus is…',
			choices: [
				{ text: 'heavier' },
				{ text: 'exactly the same mass' },
				{ text: 'lighter', correct: true },
				{ text: 'massless' }
			],
			explain:
				'Energy left when the nucleus formed, and $E = mc^2$ says mass left with it: the mass defect.'
		},
		{
			kind: 'choice',
			question: 'Binding energy per nucleon peaks near iron. Which of these releases energy?',
			choices: [
				{ text: 'splitting an iron nucleus' },
				{ text: 'joining two hydrogen-2 nuclei', correct: true },
				{ text: 'joining two uranium nuclei' },
				{ text: 'splitting a helium-4 nucleus into hydrogen' }
			],
			explain:
				'Joining light nuclei moves up the curve towards iron, so the products are held more tightly and energy comes out.'
		}
	]
};

export default lesson;
