import type { Entity } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/03-kinetic-theory.md
 * The glass tube, plugs and white ring are rects, circles and segments. The
 * speed spread is a plot of the Maxwell–Boltzmann curve for N2, scaled to
 * "% of molecules per 100 m/s".
 *
 * Numbers (python3): u_rms = √(3RT/M) at 293 K: H2 1911, NH3 655, N2 511,
 * O2 478, HCl 447, CO2 407 m/s. N2 rms at 100…1000 K: 298, 422, 517, 597,
 * 731, 844, 944 m/s; peak (√(2RT/M)) 244, 345, 422, 487, 597, 689, 770 m/s.
 * 3/2 RT at 293 K = 3652 J/mol. Graham: √(36.5/17) = 1.465; ring at
 * 100 × 1.465 ÷ 2.465 = 59.4 cm from the NH3 end.
 */

type Entities = Record<string, Entity>;
const R = 8.31;
const urms = (T: number, M: number) => Math.sqrt((3 * R * T) / (M / 1000));
const upeak = (T: number, M: number) => Math.sqrt((2 * R * T) / (M / 1000));

// ── Tube ────────────────────────────────────────────────────────────────────
const TX = 60;
const PER_CM = 6.8;
function tube(ring: boolean): Entities {
	const out: Entities = {
		glassTube: rect(TX, 190, 680, 40, { fill: 0.05, tone: 'blue', width: 2.5 })
	};
	[
		[80, 202],
		[92, 216],
		[76, 220]
	].forEach(([x, y], i) => {
		out[`plugL${i}`] = circle(x!, y!, 9, { tone: 'muted', filled: true });
		out[`plugR${i}`] = circle(800 - x!, y!, 9, { tone: 'muted', filled: true });
	});
	for (let k = 0; k <= 10; k++) {
		const x = TX + PER_CM * 10 * k;
		out[`rt${k}`] = segment(x, 232, x, 242, { width: 2 });
		if (k % 2 === 0)
			out[`rl${k}`] = text(x, 256, `${10 * k}`, { size: 14, tone: 'muted', bold: false });
	}
	if (!ring) {
		out.endL = text(130, 292, 'ammonia, $\\ce{NH3}$', { size: 16 });
		out.endR = text(670, 292, 'hydrogen chloride, $\\ce{HCl}$', { size: 16 });
		out.eqn = text(400, 110, '$\\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$', { size: 24 });
		out.qm = text(400, 210, '?', { size: 30, tone: 'unknown' });
		out.why = text(400, 380, 'Molecules fly at about 500 m/s. Why does it take minutes?', {
			size: 19,
			tone: 'unknown'
		});
	} else {
		const xr = TX + PER_CM * 59.4;
		out.ring = rect(xr - 6, 192, 12, 36, { tone: 'muted', fill: 0.8, width: 1 });
		out.goL = segment(100, 170, xr - 8, 170, { arrow: 'end', width: 3, tone: 'blue' });
		out.goR = segment(720, 170, xr + 8, 170, { arrow: 'end', width: 3, tone: 'error' });
		out.goLL = text((100 + xr) / 2, 148, '$\\ce{NH3}$: 59 cm', { size: 17, tone: 'blue' });
		out.goRL = text((720 + xr) / 2, 148, '$\\ce{HCl}$: 41 cm', { size: 17, tone: 'error' });
		out.graham = panel(
			130,
			295,
			540,
			[
				'$\\dfrac{\\text{rate}(\\ce{NH3})}{\\text{rate}(\\ce{HCl})} = \\sqrt{\\dfrac{36.5}{17}} = 1.47$',
				'ring: $100 \\times 1.47 \\div 2.47 = 59$ cm from the $\\ce{NH3}$ end'
			],
			{ title: 'Graham’s law', size: 17, highlight: 1 }
		);
	}
	return out;
}

// ── Step 2: the kinetic model ───────────────────────────────────────────────
function modelScene(): Entities {
	const out: Entities = {
		box: particleBox(60, 90, 300, 300, {
			n: 14,
			r: 9,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 13
		}),
		model: panel(
			400,
			90,
			370,
			[
				'tiny particles, mostly empty space',
				'fast, straight lines, every direction',
				'bounces lose no energy',
				'no pulls between particles',
				'average energy ∝ T in kelvin'
			],
			{ title: 'Kinetic model', size: 17 }
		)
	};
	const zz = [110, 330, 180, 250, 150, 160, 260, 200, 230, 300, 320, 260, 300, 130, 200, 120];
	for (let i = 0; i + 3 < zz.length; i += 2)
		out[`zz${i / 2}`] = segment(zz[i]!, zz[i + 1]!, zz[i + 2]!, zz[i + 3]!, {
			width: 2.5,
			tone: 'accent',
			arrow: i + 4 >= zz.length ? 'end' : undefined
		});
	return out;
}

// ── Steps 3–4: the speed spread ─────────────────────────────────────────────
const MF: Frame = { x: 90, y: 60, w: 470, h: 300, xmin: 0, xmax: 2000, ymin: 0, ymax: 40 };
/** % of N2 molecules per 100 m/s at speed v. */
const mb = (v: number, T: number) => {
	const a = 0.028 / (2 * R * T);
	return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v) * 1e4;
};
const curve = (T: number) => sample(MF, (v) => mb(v, T), 100, 0, 2000);

function spreadAxes(): Entities {
	return {
		mAxes: axes(MF, {
			xstep: 500,
			ystep: 10,
			xlabel: 'speed (m/s)',
			ylabel: '% per 100 m/s'
		})
	};
}

function rmsLine(id: string, u: number, top: number, tone: 'accent' | 'result'): Entities {
	return {
		[id]: segment(sx(MF, u), sy(MF, 0), sx(MF, u), top, { width: 2, dashed: true, tone }),
		[`${id}L`]: text(sx(MF, u) + 6, top - 12, `${Math.round(u)} m/s`, {
			size: 15,
			anchor: 'start',
			tone
		})
	};
}

const TEMPS = [100, 200, 300, 400, 600, 800, 1000];
function spread(t: number) {
	const T = TEMPS.includes(t) ? t : 300;
	const u = urms(T, 28);
	return {
		scene: {
			entities: {
				...spreadAxes(),
				curve: plot(MF, curve(T), { tone: 'accent', width: 3 }),
				...rmsLine('rms', u, 90, 'accent'),
				card: panel(
					590,
					90,
					180,
					[`T = ${T} K`, `peak: ${Math.round(upeak(T, 28))} m/s`, `rms: ${Math.round(u)} m/s`],
					{ title: '$\\ce{N2}$ at T', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { T: `${T} K`, M: '28 g/mol', u: `${Math.round(u)} m/s`, ke: '?' }
	};
}

function twiceHot(revealed: boolean): Entities {
	const out: Entities = {
		...spreadAxes(),
		curve: plot(MF, curve(300), { tone: 'accent', width: 3 }),
		...rmsLine('rms', urms(300, 28), 90, 'accent'),
		card: panel(
			590,
			90,
			180,
			revealed
				? ['300 K: 517 m/s', '600 K: 731 m/s', '× 1.41 = × $\\sqrt2$']
				: ['300 K: 517 m/s', '600 K: ? m/s'],
			{ title: '$\\ce{N2}$', size: 17, highlight: revealed ? 2 : undefined }
		)
	};
	if (revealed) {
		out.curve2 = plot(MF, curve(600), { tone: 'result', width: 3, dashed: true });
		Object.assign(out, rmsLine('rms2', urms(600, 28), 115, 'result'));
	}
	return out;
}

// ── Step 5: one molecule in a box ───────────────────────────────────────────
function boxDerive(): Entities {
	const burst = (id: string, x: number, y: number, nx: number): Entities => {
		const out: Entities = {};
		[-0.6, 0, 0.6].forEach((t, i) => {
			const n = Math.hypot(1, t);
			out[`${id}${i}`] = segment(
				x + (4 * nx) / n,
				y + (4 * t) / n,
				x + (15 * nx) / n,
				y + (15 * t) / n,
				{
					width: 2.5,
					tone: 'accent'
				}
			);
		});
		return out;
	};
	return {
		cube: rect(60, 120, 240, 240, { fill: 0, width: 2.5 }),
		mol: counter(150, 240, { r: 12, tone: 'blue' }),
		goOut: segment(168, 240, 296, 240, { arrow: 'end', width: 2.5, tone: 'accent' }),
		goBack: segment(296, 262, 64, 262, { arrow: 'end', width: 2.5, tone: 'accent' }),
		...burst('bR', 300, 240, 1),
		...burst('bL', 60, 262, -1),
		uL: text(232, 218, 'speed u', { size: 16 }),
		mL: text(150, 292, 'mass m', { size: 16 }),
		derive: panel(
			330,
			60,
			440,
			[
				'faster → harder hits, more often',
				'$pV = \\tfrac13 N m \\overline{u^2}$',
				'$Nm$ = total mass $= nM$',
				'$\\tfrac13 nM\\overline{u^2} = nRT$',
				'$\\tfrac12 M\\overline{u^2} = \\tfrac32 RT$',
				'$u_{rms} = \\sqrt{3RT \\div M}$'
			],
			{ title: 'From one molecule to $pV = nRT$', size: 18, highlight: 4 }
		)
	};
}

// ── Step 6: four gases ──────────────────────────────────────────────────────
const GASES = [
	{ key: 'H2', name: '$\\ce{H2}$', plain: 'H₂', M: 2 },
	{ key: 'N2', name: '$\\ce{N2}$', plain: 'N₂', M: 28 },
	{ key: 'O2', name: '$\\ce{O2}$', plain: 'O₂', M: 32 },
	{ key: 'CO2', name: '$\\ce{CO2}$', plain: 'CO₂', M: 44 }
];
function race(k: string) {
	const pick = GASES.find((g) => g.key === k) ?? GASES[0]!;
	const out: Entities = {};
	GASES.forEach((g, i) => {
		const y = 80 + 45 * i;
		const u = Math.round(urms(293, g.M));
		const on = g.key === pick.key;
		out[`bar${i}`] = rect(160, y - 15, 0.28 * u, 30, {
			tone: on ? 'result' : 'muted',
			fill: on ? 0.7 : 0.3,
			width: 1.5
		});
		out[`barN${i}`] = text(140, y, g.name, { size: 18, anchor: 'end' });
		out[`barV${i}`] = text(168 + 0.28 * u, y, `${u} m/s`, {
			size: 16,
			anchor: 'start',
			tone: on ? 'result' : 'muted'
		});
	});
	const u = Math.round(urms(293, pick.M));
	out.work = panel(
		160,
		260,
		460,
		[
			`$u = \\sqrt{3 \\times 8.31 \\times 293 \\div ${(pick.M / 1000).toFixed(3)}}$`,
			`$u$ = ${u} m/s`,
			'average KE: 3.65 kJ/mol'
		],
		{ title: `${pick.name} at 293 K`, size: 18, highlight: 1 }
	);
	return {
		scene: { entities: out },
		metrics: { T: '293 K', M: `${pick.M} g/mol`, u: `${u} m/s`, ke: '3.65 kJ/mol' }
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		box: particleBox(60, 100, 240, 240, {
			n: 14,
			r: 9,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 13
		}),
		rules: panel(340, 90, 430, [
			'average KE per mole $= \\tfrac32 RT$',
			'$u_{rms} = \\sqrt{3RT \\div M}$',
			'2 × T → 1.41 × speed',
			'rate of spreading $\\propto 1 \\div \\sqrt{M}$'
		])
	};
}

const lesson: LessonInput = {
	id: 'kinetic-theory',
	title: 'Kinetic theory: speed and temperature',
	summary:
		'Ammonia and hydrogen chloride race down a glass tube and meet in a white ring. Where they meet tells you how temperature sets the speed of molecules.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ideal-gas-equation'],
	metrics: [
		{ key: 'T', label: 'Temperature' },
		{ key: 'M', label: 'Molar mass' },
		{ key: 'u', label: 'Speed' },
		{ key: 'ke', label: 'Energy' }
	],
	goals: [
		{
			text: 'State the ideas of the kinetic model of a gas and explain why gases spread slowly',
			step: 2
		},
		{ text: 'Describe how the spread of molecular speeds changes with temperature', step: 3 },
		{
			text: 'Show that the average kinetic energy is $\\tfrac32 RT$ per mole, and find the rms speed $\\sqrt{3RT \\div M}$',
			step: 5
		},
		{ text: 'Use Graham’s law to compare how fast two gases spread', step: 7 }
	],
	steps: [
		{
			short: 'A ring in a tube',
			chapter: 'problem',
			title: 'Where will the white ring form?',
			body: [
				'A teacher pushes cotton wool soaked in ammonia solution into one end of a 100 cm glass tube, and cotton wool soaked in concentrated hydrochloric acid into the other. Gases leave both plugs and spread along the tube.',
				'Where they meet, they react to make a white ring of solid ammonium chloride. Where along the tube does the ring form? And why does it take several minutes, when the molecules move at hundreds of metres per second?'
			],
			callout: {
				kind: 'warn',
				text: 'Both liquids give off choking fumes. This is a teacher demonstration in a fume cupboard, with goggles and gloves; the plugs keep the gases inside the tube.'
			},
			changes: ['+ glass tube with two plugs', '+ the reaction', '+ the question'],
			metrics: { T: '293 K', M: '17 and 36.5 g/mol', u: '?', ke: '?' },
			scene: { entities: tube(false) }
		},
		{
			short: 'The kinetic model',
			chapter: 'explore',
			title: 'Five ideas behind every gas law',
			body: [
				'Chemists explain gases with a simple picture, the <b>kinetic model</b>. A gas is tiny particles in mostly empty space, flying in straight lines in every direction. They bounce off each other and the walls without losing energy, and don’t pull on each other. Their average energy depends only on the kelvin temperature.',
				'That explains the slow ring. In air, a molecule hits another one billions of times every second, travelling less than a ten-thousandth of a millimetre between hits. Its path is a <b>zigzag</b>, so it makes slow progress along the tube.'
			],
			callout: {
				kind: 'concept',
				text: 'A gas that follows this model exactly is called an ideal gas. Real gases come close at room temperature and pressure.'
			},
			changes: ['− the tube', '+ a gas box with one zigzag path', '+ the five ideas'],
			metrics: { T: '293 K', M: '?', u: 'hundreds of m/s', ke: '?' },
			scene: { entities: modelScene() }
		},
		{
			short: 'Speeds spread out',
			chapter: 'explore',
			title: 'Not every molecule moves at the same speed',
			body: [
				'Collisions keep changing each molecule’s speed, so at any moment the speeds are spread out: a few slow, most middling, a few very fast. The graph shows the spread for nitrogen. Its middle is described by the <b>rms speed</b>, a kind of average.',
				'Slide the temperature. Hotter gas has a lower, wider hump that shifts to faster speeds. At 300 K about 1 % of molecules move faster than 1000 m/s; at 600 K, about 13 %.'
			],
			callout: {
				kind: 'concept',
				text: 'rms means “root mean square”: square every molecule’s speed, take the mean, then the square root. It is the speed that gives the average kinetic energy.'
			},
			changes: [
				'− the gas box and model',
				'+ graph of the spread of speeds',
				'+ slider for the temperature'
			],
			metrics: spread(300).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'T', label: 'Temperature (K)', min: 100, max: 1000, value: 300, snaps: TEMPS }
				]
			},
			scene: spread(300).scene,
			live: (v) => spread(Number(v.T))
		},
		{
			short: 'Twice as hot',
			chapter: 'predict',
			title: 'Double the kelvin temperature: how much faster?',
			body: [
				'Nitrogen at 300 K has an rms speed of 517 m/s. You heat it to 600 K, twice the kelvin temperature. What happens to the rms speed?'
			],
			revealBody: [
				'The kelvin temperature measures the average <b>kinetic energy</b>, $\\tfrac12 mu^2$, not the speed. Twice the temperature means twice the energy. Since energy grows with speed squared, the speed grows only $\\sqrt2 = 1.41$ times: 517 m/s becomes 731 m/s.'
			],
			changes: [
				'~ the slider goes; the 300 K curve stays',
				'~ (after you answer) + the 600 K curve'
			],
			metrics: { T: '300 K → 600 K', M: '28 g/mol', u: '?', ke: 'doubles' },
			predict: {
				question: 'Nitrogen goes from 300 K to 600 K. Its rms speed…',
				choices: [
					{
						text: 'doubles, to 1034 m/s',
						hint: 'Temperature doubles the kinetic energy, $\\tfrac12 mu^2$. Speed is squared in it, so doubling the energy doesn’t double the speed.'
					},
					{ text: 'goes up 1.41 times, to 731 m/s', correct: true },
					{
						text: 'goes up 4 times',
						hint: 'Four times the speed would need sixteen times the energy.'
					},
					{
						text: 'stays the same',
						hint: 'Hotter gas means faster molecules on average: the hump shifts right.'
					}
				]
			},
			scene: { entities: twiceHot(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twiceHot(true) },
							metrics: { T: '300 K → 600 K', M: '28 g/mol', u: '517 → 731 m/s', ke: 'doubles' }
						}
					: {}
		},
		{
			short: 'Energy and speed',
			chapter: 'derive',
			title: 'Average energy = 3/2 RT per mole',
			body: [
				'A faster molecule hits the wall harder, and also gets back to it sooner, so its push grows with $mu^2$. Add up N molecules moving in three directions and you get $pV = \\tfrac13 Nm\\overline{u^2}$, where $\\overline{u^2}$ is the mean of the squared speeds.',
				'Set that equal to $pV = nRT$. For one mole, the kinetic energy is $\\tfrac12 M\\overline{u^2} = \\tfrac32 RT$. It depends <b>only on the temperature</b>, not on the gas. Rearranged: $u_{rms} = \\sqrt{3RT \\div M}$.'
			],
			callout: {
				kind: 'tip',
				text: 'In $\\sqrt{3RT \\div M}$, put M in kg/mol (28 g/mol = 0.028 kg/mol) so the speed comes out in m/s.'
			},
			changes: ['− the graph', '+ one molecule bouncing in a box', '+ the derivation'],
			metrics: { T: 'any', M: 'any', u: '$\\sqrt{3RT \\div M}$', ke: '$\\tfrac32 RT$ per mole' },
			scene: { entities: boxDerive() }
		},
		{
			short: 'Light and heavy',
			chapter: 'technique',
			title: 'Same temperature, different speeds',
			body: [
				'Pick a gas. At 293 K, hydrogen molecules average 1911 m/s, nitrogen 511 m/s and carbon dioxide 407 m/s. Every gas has the same average kinetic energy, 3.65 kJ/mol, so <b>lighter molecules must move faster</b>.',
				'Hydrogen is 14 times lighter than nitrogen, so it moves $\\sqrt{14} = 3.7$ times faster.'
			],
			callout: {
				kind: 'warn',
				text: 'The same temperature does not mean the same speed. It means the same average kinetic energy, so light molecules are fast and heavy ones slow.'
			},
			changes: [
				'− the bouncing molecule and derivation',
				'+ speed bars for four gases',
				'+ switch: which gas'
			],
			metrics: race('H2').metrics,
			interact: {
				kind: 'toggle',
				key: 'gas',
				label: 'Gas',
				value: 'H2',
				options: GASES.map((g) => ({ value: g.key, label: g.plain }))
			},
			scene: race('H2').scene,
			live: (v) => race(String(v.gas))
		},
		{
			short: 'Back to the tube',
			chapter: 'insight',
			title: 'The ring forms nearer the HCl end',
			body: [
				'Both gases are at the same temperature, so their molecules have the same average kinetic energy. Ammonia (17 g/mol) is lighter than hydrogen chloride (36.5 g/mol), so it moves faster: 655 m/s against 447 m/s, 1.47 times faster.',
				'So the gases spread at rates in the ratio 1.47 : 1, and meet <b>59 cm from the ammonia end</b>, nearer the HCl. This is <b>Graham’s law</b>: the rate a gas spreads is inversely proportional to the square root of its molar mass.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why a hydrogen balloon goes flat faster than an air one: the light, fast $\\ce{H2}$ molecules escape through tiny gaps in the rubber more quickly.'
			},
			changes: ['− bars and card', '+ the tube with its white ring', '+ Graham’s law working'],
			metrics: { T: '293 K', M: '17 and 36.5 g/mol', u: '655 and 447 m/s', ke: 'same for both' },
			scene: { entities: tube(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In the <b>kinetic model</b>, a gas is tiny particles flying and bouncing in mostly empty space, with no pulls between them.</li><li>Molecular speeds are spread out; hotter gas has more fast molecules.</li><li>The average kinetic energy is $\\tfrac32 RT$ per mole: it depends only on the kelvin temperature.</li><li><b>rms speed</b> $= \\sqrt{3RT \\div M}$: lighter molecules are faster, and gases spread at rates $\\propto 1 \\div \\sqrt{M}$ (Graham’s law).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: real gases. Squeeze a gas hard or cool it down and the “tiny, no pulls” ideas start to fail.'
			},
			changes: ['− the tube', '+ the gas box and the rules'],
			metrics: {
				T: 'sets energy',
				M: 'sets speed',
				u: '$\\sqrt{3RT \\div M}$',
				ke: '$\\tfrac32 RT$'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Hydrogen and oxygen are at the same temperature. Which statement is true?',
			choices: [
				{ text: 'Their molecules have the same average kinetic energy', correct: true },
				{ text: 'Hydrogen molecules have more kinetic energy on average' },
				{ text: 'Oxygen molecules have more kinetic energy because they are heavier' }
			],
			explain:
				'Average kinetic energy is $\\tfrac32 RT$ per mole: it depends only on temperature. Hydrogen is faster because it is lighter.'
		},
		{
			kind: 'choice',
			question:
				'By Graham’s law, how many times faster does $\\ce{H2}$ ($M = 2$) spread than $\\ce{O2}$ ($M = 32$)?',
			choices: [{ text: '16 times' }, { text: '2 times' }, { text: '4 times', correct: true }],
			explain: 'Rate $\\propto 1 \\div \\sqrt{M}$: $\\sqrt{32 \\div 2} = \\sqrt{16} = 4$.'
		},
		{
			kind: 'number',
			question:
				'What is the rms speed of helium atoms ($M = 0.004$ kg/mol) at 300 K, in m/s, to 3 significant figures? ($R = 8.31$ J/(mol K))',
			answer: 1367,
			tolerance: 5,
			unit: 'm/s',
			explain:
				'$\\sqrt{3 \\times 8.31 \\times 300 \\div 0.004} = \\sqrt{1\\,869\\,750} \\approx 1370$ m/s.'
		}
	]
};

export default lesson;
