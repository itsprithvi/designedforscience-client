import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/12-electromagnetic-waves.md
 * No physics kit yet: the mast is an open polygon lattice, field loops seen at
 * a slant are ellipses (closed polygons) with a short arrow on the near side,
 * the capacitor is two thick segment plates. The wave is drawn in pseudo-3D:
 * E as an up-and-down sine, B as a sine slanting down-left (out of the
 * screen), both open polygons with thin segments from the axis.
 * Stable ids: mast*, rad*, cap*, loop1*, loop2*, eW, bW, eA<k>, bA<k>, work.
 *
 * μ₀ = 4π × 10⁻⁷ T m/A, ε₀ = 8.85 × 10⁻¹² C²/(N m²): c = 1/√(μ₀ε₀) = 3.00 × 10⁸ m/s.
 * Wire 2.0 A, loops of radius 5 cm: B = 8.0 μT. Plates of radius 4.0 cm:
 * ΔE/Δt = 4.5 × 10¹³ V/m per second. Sunlight E₀ ≈ 1000 V/m → B₀ = 3.33 μT.
 */

type Entities = Record<string, Entity>;

const C_TEX = '$3.00 \\times 10^8$ m/s';

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width });

/** An ellipse (a loop seen at a slant) as a closed polygon. */
function ellipse(
	cx: number,
	cy: number,
	rx: number,
	ry: number,
	tone: Tone,
	dashed = false,
	width = 2.5
) {
	const pts: number[] = [];
	for (let j = 0; j < 48; j++) {
		const a = (2 * Math.PI * j) / 48;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return polygon(pts, { tone, dashed, width, fill: 0 });
}

// ── Step 1: mast and radio ──────────────────────────────────────────────────
function mastScene(): Entities {
	const legX = (y: number) => (30 * (390 - y)) / 270;
	const out: Entities = {
		q: text(400, 40, 'What crosses the gap? How fast?', { size: 22, tone: 'unknown' }),
		mast: polygon([90, 390, 120, 120, 150, 390], { open: true, width: 3 }),
		mastAer: segment(120, 120, 120, 80, { width: 3 }),
		mastShake: segment(142, 75, 142, 125, { arrow: 'both', tone: 'blue', width: 3 }),
		mastShakeL: text(156, 100, 'charges shake', { size: 15, tone: 'blue', anchor: 'start' }),
		mastL: text(120, 412, 'radio mast', { size: 15, tone: 'muted' }),
		gapQ: text(420, 215, '?', { size: 48, tone: 'unknown' }),
		gapL: text(420, 280, 'empty space: no wire, no air needed', { size: 16, tone: 'muted' }),
		radBody: rect(600, 300, 150, 90, { tone: 'accent', fill: 0.15, width: 2.5 }),
		radSpk: circle(640, 345, 26, { tone: 'muted' }),
		radDial: rect(685, 322, 50, 22, { fill: 0, width: 2 }),
		radAer: segment(730, 300, 730, 190, { width: 3 }),
		radShake: segment(750, 200, 750, 250, { arrow: 'both', tone: 'blue', width: 3 }),
		radL: text(675, 412, 'charges here shake too', { size: 15, tone: 'blue' })
	};
	[330, 270, 210, 160].forEach((y, i) => {
		out[`mastBar${i}`] = segment(90 + legX(y), y, 150 - legX(y), y, { width: 2 });
	});
	return out;
}

// ── Step 2: the two rules ───────────────────────────────────────────────────
function rulesScene(): Entities {
	return {
		q: text(400, 28, 'Does a changing E make B too?', { size: 20, tone: 'unknown' }),
		div: segment(400, 50, 400, 420, { dashed: true, tone: 'muted', width: 1.5 }),
		fT: text(200, 72, 'Faraday: changing B makes E', { size: 18 }),
		fB0: arrow(160, 330, 160, 170, 'blue'),
		fB1: arrow(200, 330, 200, 170, 'blue'),
		fB2: arrow(240, 330, 240, 170, 'blue'),
		fBL: text(200, 148, 'B growing', { size: 16, tone: 'blue' }),
		fLoop: ellipse(200, 250, 100, 30, 'accent'),
		fLoopA: arrow(218, 280, 182, 280, 'accent'),
		fLoopL: text(200, 382, 'E circles round', { size: 16, tone: 'accent' }),
		aT: text(600, 72, 'Ampère: current makes B', { size: 18 }),
		aWire: segment(600, 110, 600, 350, { width: 4 }),
		aI: arrow(630, 345, 630, 300, 'ink'),
		aIL: text(648, 322, '$I$', { size: 18, anchor: 'start' }),
		aLoop: ellipse(600, 250, 100, 30, 'blue'),
		aLoopA: arrow(582, 280, 618, 280, 'blue'),
		aLoopL: text(600, 382, 'B circles round', { size: 16, tone: 'blue' })
	};
}

// ── Steps 3–4: the charging capacitor ───────────────────────────────────────
const P1 = 330;
const P2 = 400;
const WY = 240;

function capScene(revealed: boolean, work: Entity): Entities {
	return {
		capW0: segment(40, WY, P1, WY, { width: 3 }),
		capW1: segment(P2, WY, 450, WY, { width: 3 }),
		capA: segment(P1, 170, P1, 310, { width: 5 }),
		capB: segment(P2, 170, P2, 310, { width: 5 }),
		capP: text(P1 - 16, 195, '+', { size: 20, tone: 'error' }),
		capN: text(P2 + 16, 195, '−', { size: 20, tone: 'blue' }),
		capI: arrow(60, 215, 140, 215, 'blue'),
		capIL: text(100, 192, '$I$ = 2.0 A', { size: 16, tone: 'blue' }),
		loop1: ellipse(180, WY, 20, 95, 'blue'),
		loop1L: text(180, 125, 'loop 1', { size: 16, tone: 'blue' }),
		loop2: revealed ? ellipse(365, WY, 20, 95, 'blue') : ellipse(365, WY, 20, 95, 'unknown', true),
		loop2L: text(365, 125, 'loop 2', { size: 16, tone: revealed ? 'blue' : 'unknown' }),
		...(revealed
			? {
					capE0: arrow(P1 + 6, 200, P2 - 6, 200, 'accent', 2.5),
					capE1: arrow(P1 + 6, WY, P2 - 6, WY, 'accent', 2.5),
					capE2: arrow(P1 + 6, 280, P2 - 6, 280, 'accent', 2.5),
					capEL: text(365, 365, 'E growing', { size: 15, tone: 'accent' })
				}
			: {}),
		work
	};
}

const loopPanel = (revealed: boolean) =>
	panel(
		480,
		130,
		290,
		[
			'Wire current: 2.0 A',
			'Loop 1, round the wire: 8.0 μT',
			revealed ? 'Loop 2, round the gap: 8.0 μT' : 'Loop 2, round the gap: ?'
		],
		{ title: 'Both loops: radius 5 cm', highlight: 2, size: 16 }
	);

const dispPanel = panel(
	480,
	110,
	290,
	[
		'Gap field: $E = Q/(\\varepsilon_0 A)$',
		'Flux: $\\Phi_E = EA = Q/\\varepsilon_0$',
		'$\\varepsilon_0 \\times \\Delta\\Phi_E/\\Delta t = \\Delta Q/\\Delta t$',
		'$= I = 2.0$ A',
		'$I_d = \\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$'
	],
	{ title: 'Displacement current', highlight: 3, size: 16 }
);

// ── Step 5: Maxwell's equations ─────────────────────────────────────────────
function maxwellScene(): Entities {
	return {
		mT: text(400, 50, 'Maxwell’s equations', { size: 22 }),
		mTab: table(
			20,
			90,
			[
				['Law', 'What it says', 'In symbols'],
				['Gauss (E)', 'Charges make E fields that spread out', '$\\Phi_E = Q/\\varepsilon_0$'],
				['Gauss (B)', 'No magnetic charges; B lines are loops', '$\\Phi_B = 0$'],
				[
					'Faraday',
					'A changing B field makes an E field',
					'$\\varepsilon = -\\Delta\\Phi_B/\\Delta t$'
				],
				[
					'Ampère–Maxwell',
					'A current or a changing E field makes B',
					'$\\oint B\\,dl = \\mu_0(I + I_d)$'
				]
			],
			{ colW: [150, 360, 250], rowH: 54, header: true, highlightRow: 4, size: 15 }
		),
		mNote: text(400, 405, 'Gauss: flux out of a closed surface · Faraday: flux through a loop', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Steps 6–9: the travelling wave ──────────────────────────────────────────
const AY = 230;
const XS = 60;
const XE = 470;
const LAM = 210;
const X0 = 250;
const AE = 80;
/** B is drawn slanting down-left: out of the screen. */
const BD = { x: -22, y: 32 };

/** Field at x as a fraction of its peak, t in eighths of a cycle. */
const field = (x: number, t: number) =>
	Math.cos((2 * Math.PI * (x - X0)) / LAM - (2 * Math.PI * t) / 8);

function waveScene(t: number): Entities {
	const ePts: number[] = [];
	const bPts: number[] = [];
	for (let x = XS; x <= XE + 0.01; x += 3) {
		const f = field(x, t);
		ePts.push(x, AY - AE * f);
		bPts.push(x + BD.x * f, AY + BD.y * f);
	}
	const out: Entities = {
		keyE: text(40, 45, 'E field: up and down', { size: 16, tone: 'accent', anchor: 'start' }),
		keyB: text(40, 72, 'B field: in and out of the screen', {
			size: 16,
			tone: 'blue',
			anchor: 'start'
		}),
		axis: segment(30, AY, XE + 10, AY, { tone: 'muted', width: 2 }),
		watch: segment(X0, 130, X0, 330, { dashed: true, tone: 'muted', width: 2 }),
		eW: polygon(ePts, { open: true, width: 3, tone: 'accent', fill: 0 }),
		bW: polygon(bPts, { open: true, width: 3, tone: 'blue', fill: 0 }),
		trav: arrow(150, 385, 370, 385, 'muted', 2.5),
		travL: text(260, 410, 'travels this way', { size: 15, tone: 'muted' })
	};
	for (let k = 0; XS + k * (LAM / 8) <= XE + 0.01; k++) {
		const x = XS + k * (LAM / 8);
		const f = field(x, t);
		out[`eA${k}`] = segment(x, AY, x, AY - AE * f, { tone: 'accent', width: 1.5, alpha: 0.6 });
		out[`bA${k}`] = segment(x, AY, x + BD.x * f, AY + BD.y * f, {
			tone: 'blue',
			width: 1.5,
			alpha: 0.6
		});
	}
	return out;
}

/** "0.71" etc.; the sign becomes a direction. */
const frac = (f: number) => Math.abs(f).toFixed(2);

function readout(t: number): Entity {
	const f = Math.round(field(X0, t) * 1e9) / 1e9;
	const zero = Math.abs(f) < 1e-6;
	return panel(
		490,
		110,
		290,
		[
			zero ? '$E$ = 0' : `$E$ = ${frac(f)} $E_0$, ${f > 0 ? 'up' : 'down'}`,
			zero ? '$B$ = 0' : `$B$ = ${frac(f)} $B_0$, ${f > 0 ? 'out of screen' : 'into screen'}`,
			'They peak together'
		],
		{ title: 'At the dashed line', highlight: 2, size: 16 }
	);
}

const speedPanel = panel(
	490,
	90,
	290,
	[
		'$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A',
		'$\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\text{C}^2/(\\text{N m}^2)$',
		'$c = 1/\\sqrt{\\mu_0\\varepsilon_0}$',
		'$= 1/\\sqrt{1.11 \\times 10^{-17}\\ \\text{s}^2/\\text{m}^2}$',
		`$c$ = ${C_TEX}`
	],
	{ title: 'Speed from two lab numbers', highlight: 4, size: 15 }
);

const sunPanel = (revealed: boolean) =>
	panel(
		490,
		110,
		290,
		[
			'Peak field: $E_0 \\approx 1000$ V/m',
			'$B_0 = E_0 / c$',
			...(revealed
				? ['$= 1000 \\div (3.00 \\times 10^8)$', '$B_0 = 3.33 \\times 10^{-6}$ T $= 3.33$ μT']
				: ['$B_0 = ?$'])
		],
		{ title: 'Sunlight at noon', highlight: revealed ? 3 : 2, size: 16 }
	);

const rulesPanel = panel(
	490,
	90,
	290,
	[
		'Changing B makes E (Faraday)',
		'Changing E makes B (Maxwell)',
		'$I_d = \\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$',
		'$c = 1/\\sqrt{\\mu_0\\varepsilon_0} = 3.00 \\times 10^8$ m/s',
		'$E = cB$; E ⊥ B ⊥ travel'
	],
	{ title: 'Rules', size: 15 }
);

const lesson: LessonInput = {
	id: 'electromagnetic-waves',
	title: 'Maxwell’s equations and electromagnetic waves',
	summary:
		'Charges shaking in a radio mast make charges shake in your radio, kilometres away, through empty space. Find the missing piece Maxwell added to the laws of electricity, and why it predicts the speed of light.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['faradays-law', 'amperes-law', 'electromagnetic-spectrum'],
	metrics: [
		{ key: 'id', label: 'Gap current' },
		{ key: 'speed', label: 'Wave speed' },
		{ key: 'b0', label: 'Peak B, sunlight' }
	],
	goals: [
		{ text: 'Explain how a changing electric field makes a magnetic field', step: 3 },
		{
			text: 'Find the displacement current $I_d = \\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$',
			step: 4
		},
		{ text: 'State Maxwell’s four equations in words', step: 5 },
		{
			text: 'Describe an electromagnetic wave: E and B at right angles, rising and falling together',
			step: 6
		},
		{ text: 'Calculate $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ and use $E = cB$', step: 8 }
	],
	steps: [
		{
			short: 'Across empty space',
			chapter: 'problem',
			title: 'What crosses the gap?',
			body: [
				'An AC current in a radio mast makes charges shake up and down in its aerial. A moment later, charges in a radio aerial far away start to shake in the same rhythm. That is how the radio receives the station.',
				'Nothing joins the two: no wire, and the signal crosses empty space too, as it did from Chandrayaan-3 on the Moon. <b>What crosses the gap, and how fast?</b>'
			],
			changes: ['+ radio mast with shaking charges', '+ a radio far away', '+ the question'],
			metrics: { id: '?', speed: '?', b0: '?' },
			scene: { entities: mastScene() }
		},
		{
			short: 'Two rules you know',
			chapter: 'insight',
			title: 'Each kind of field can make the other',
			body: [
				'You have met two rules. Faraday’s law: a <b>changing magnetic field</b> makes an electric field that circles round it. That is what drives the current in a generator.',
				'Ampère’s law: a <b>current</b> makes a magnetic field that circles round it. Maxwell noticed that the rules were lopsided. A changing B makes E, but nothing said that a changing E makes B.'
			],
			callout: {
				kind: 'concept',
				text: 'A field is what a charge would feel at each point. E pushes on any charge; B pushes only on a moving one.'
			},
			changes: ['− mast and radio', '+ Faraday’s rule', '+ Ampère’s rule'],
			metrics: { id: '?', speed: '?', b0: '?' },
			scene: { entities: rulesScene() }
		},
		{
			short: 'Round the gap',
			chapter: 'predict',
			title: 'Is there a magnetic field round the gap?',
			body: [
				'A capacitor is charging: a current of 2.0 A flows in the wire, and charge piles up on the plates. Ampère’s law gives 8.0 μT round loop 1, which circles the wire.',
				'Loop 2 is the same size, but it circles the gap, where no charge flows. It is bigger than the plates. Is there a magnetic field round loop 2?'
			],
			revealBody: [
				'Experiments find <b>the same 8.0 μT</b> round the gap. No charge crosses it, but the electric field between the plates is growing as charge piles up. A <b>changing electric field makes a magnetic field</b>, the same way a current does.',
				'Maxwell called it the <b>displacement current</b>. It is not moving charge, but it makes a magnetic field exactly as a current would.'
			],
			callout: {
				kind: 'warn',
				text: '“No current crosses the gap” is true for charge. But the changing electric field in the gap counts as a current for making B, so the magnetic field doesn’t stop at the plates.'
			},
			changes: [
				'− the two rules',
				'+ a charging capacitor with two loops',
				'~ (after you answer) the field in the gap and loop 2’s 8.0 μT'
			],
			metrics: { id: '?', speed: '?', b0: '?' },
			predict: {
				question: 'Round loop 2, the magnetic field is…',
				choices: [
					{
						text: 'zero: no charge crosses the gap, so no current goes through loop 2',
						hint: 'That is what Ampère’s law with currents alone would say. But something in the gap is changing all the time: the electric field between the plates grows as charge piles up.'
					},
					{
						text: 'there, but much weaker than round the wire',
						hint: 'Measurements find it as strong as round the wire. Something in the gap must count exactly like the 2.0 A in the wire.'
					},
					{
						text: 'the same 8.0 μT: the changing electric field in the gap acts like a current',
						correct: true
					},
					{
						text: 'there only if the gap is filled with metal',
						hint: 'Metal would join the plates and stop the capacitor charging. The field is there with air, or even empty space, in the gap.'
					}
				]
			},
			scene: { entities: capScene(false, loopPanel(false)) },
			live: ({ revealed }) => {
				const r = revealed === true;
				return {
					scene: { entities: capScene(r, loopPanel(r)) },
					metrics: { id: r ? '2.0 A' : '?', speed: '?', b0: '?' }
				};
			}
		},
		{
			short: 'Displacement current',
			chapter: 'derive',
			title: 'Why the gap “carries” exactly 2.0 A',
			body: [
				'From the capacitors lesson, the field between the plates is $E = Q/(\\varepsilon_0 A)$. The electric flux through the gap, field × area, is then $\\Phi_E = Q/\\varepsilon_0$. As charge flows on, the flux grows: $\\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t = \\Delta Q/\\Delta t$, which is the current in the wire.',
				'So the <b>displacement current</b> $I_d = \\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$ is always exactly the current that feeds the plates: 2.0 A here. Maxwell added it to Ampère’s law, next to the ordinary current.'
			],
			callout: {
				kind: 'insight',
				text: 'For 2.0 A, the field between plates 4.0 cm in radius must grow by $4.5 \\times 10^{13}$ V/m every second. A tiny $\\varepsilon_0$ hides the effect, which is why nobody noticed it before Maxwell.'
			},
			changes: ['~ the panel shows where 2.0 A comes from'],
			metrics: { id: '2.0 A', speed: '?', b0: '?' },
			scene: { entities: capScene(true, dispPanel) }
		},
		{
			short: 'Maxwell’s equations',
			chapter: 'insight',
			title: 'Four laws for all of electricity and magnetism',
			body: [
				'With the displacement current added, four laws describe every electric and magnetic effect you have met. These are <b>Maxwell’s equations</b>.',
				'The first two say where fields start: E lines start and end on charges, but B lines never end, because there are no magnetic charges. The last two say how fields make each other. In the fourth, $\\oint B\\,dl$ means “add up B along the loop”, as in Ampère’s law.'
			],
			callout: {
				kind: 'concept',
				text: 'Now the laws are balanced: a changing B makes E, and a changing E makes B. That balance is what lets a wave exist.'
			},
			changes: ['− capacitor', '+ table of Maxwell’s equations'],
			metrics: { id: '2.0 A', speed: '?', b0: '?' },
			scene: { entities: maxwellScene() }
		},
		{
			short: 'The wave itself',
			chapter: 'explore',
			title: 'Fields that keep each other going',
			body: [
				'Now put the two rules together. A changing E field makes a B field. That B field is changing too, so it makes an E field, and so on. Each keeps the other going, and the pair <b>travels away on its own</b>, even through empty space. Drag time forward.',
				'E and B are at right angles to each other and to the direction of travel, which is the direction of $\\vec E \\times \\vec B$. They rise and fall <b>together</b>. Shaking charges in an aerial keep both fields changing, and so launch the wave.'
			],
			callout: {
				kind: 'warn',
				text: 'The curves are graphs of field strength, not a path. Nothing in space moves up and down: at each point, only the size and direction of the fields change.'
			},
			changes: ['− table', '+ the travelling wave of E and B', '+ time slider'],
			metrics: { id: '2.0 A', speed: '?', b0: '?' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Time (eighths of a cycle)', min: 0, max: 8, step: 1, value: 0 }
				]
			},
			scene: { entities: { ...waveScene(0), work: readout(0) } },
			live: (v) => {
				const t = Number(v.t);
				return { scene: { entities: { ...waveScene(t), work: readout(t) } } };
			}
		},
		{
			short: 'The speed of light',
			chapter: 'derive',
			title: 'How fast does the wave travel?',
			body: [
				'Maxwell’s equations fix how fast the wave must travel. The speed depends only on $\\mu_0$, from the magnetic field of a current, and $\\varepsilon_0$, from the electric field of a charge: <b>$c = 1/\\sqrt{\\mu_0\\varepsilon_0}$</b>.',
				'Units first: T m/A is N/A², and N/A² × C²/(N m²) = C²/(A² m²) = s²/m², because a coulomb is an ampere-second. So $1/\\sqrt{\\mu_0\\varepsilon_0}$ is in m/s. The number is $3.00 \\times 10^8$ m/s, the speed of light. Maxwell concluded that <b>light is an electromagnetic wave</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Every kind in the electromagnetic spectrum, from radio waves to gamma rays, is this same wave of E and B. Only the frequency is different.'
			},
			changes: ['~ the panel works out the speed'],
			metrics: { id: '2.0 A', speed: C_TEX, b0: '?' },
			scene: { entities: { ...waveScene(0), work: speedPanel } }
		},
		{
			short: 'Sunlight’s B field',
			chapter: 'technique',
			title: 'How strong is the magnetic field in sunlight?',
			body: [
				'In the wave, E and B are locked together: <b>$E = cB$</b> at every point. Faraday’s law gives this. As the wave sweeps across a loop of height $h$ at speed $c$, the magnetic flux through it grows by $Bch$ each second, and that must equal the voltage $Eh$ round the loop.',
				'Sunlight at noon has a peak electric field of about 1000 V/m. Find its peak magnetic field in microtesla (1 μT $= 10^{-6}$ T).'
			],
			revealBody: [
				'$B_0 = 1000 \\div (3.00 \\times 10^8) = 3.33 \\times 10^{-6}$ T, about <b>3.3 μT</b>: smaller than Earth’s own magnetic field, about 50 μT. Yet the B part carries exactly as much of the wave’s energy as the E part.'
			],
			changes: ['~ the panel: sunlight’s fields'],
			metrics: { id: '2.0 A', speed: C_TEX, b0: '?' },
			interact: {
				kind: 'input',
				prompt: 'The peak magnetic field in sunlight is … μT.',
				answer: 3.33,
				tolerance: 0.05,
				hints: [
					{
						values: [0.00000333, 0.0000033],
						text: 'That is in tesla. One microtesla is $10^{-6}$ T, so divide by $10^{-6}$.'
					},
					{
						values: [300000000000, 3e11],
						text: 'You multiplied. $E = cB$, so $B = E \\div c$.'
					}
				],
				otherHint:
					'Work out $1000 \\div (3.00 \\times 10^8)$ to get tesla, then divide by $10^{-6}$ for microtesla.'
			},
			scene: { entities: { ...waveScene(0), work: sunPanel(false) } },
			live: ({ revealed }) => {
				const r = revealed === true;
				return {
					scene: { entities: { ...waveScene(0), work: sunPanel(r) } },
					metrics: { id: '2.0 A', speed: C_TEX, b0: r ? '3.33 μT' : '?' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A changing magnetic field makes an electric field (Faraday), and a changing electric field makes a magnetic field (Maxwell).</li><li>The <b>displacement current</b> $I_d = \\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$ joins the ordinary current in Ampère’s law; round a charging capacitor it equals the current in the wire.</li><li><b>Maxwell’s equations</b>: two Gauss laws, Faraday’s law and the Ampère–Maxwell law describe all of electricity and magnetism.</li><li>An electromagnetic wave is E and B at right angles, rising and falling together, travelling along $\\vec E \\times \\vec B$.</li><li>Its speed is $c = 1/\\sqrt{\\mu_0\\varepsilon_0} = 3.00 \\times 10^8$ m/s, and $E = cB$. Light is an electromagnetic wave.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: optics. You will follow light as rays through mirrors and lenses, and then as waves that spread and interfere.'
			},
			changes: ['~ the panel: the rules'],
			metrics: { id: '2.0 A', speed: C_TEX, b0: '3.33 μT' },
			scene: { entities: { ...waveScene(0), work: rulesPanel } }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a radio wave the peak magnetic field is $2.0 \\times 10^{-8}$ T. Its peak electric field is…',
			answer: 6,
			tolerance: 0.05,
			unit: 'V/m',
			explain: '$E = cB = 3.0 \\times 10^8 \\times 2.0 \\times 10^{-8} = 6.0$ V/m.'
		},
		{
			kind: 'choice',
			question: 'In an electromagnetic wave, the electric and magnetic fields are…',
			choices: [
				{ text: 'parallel to each other and to the direction of travel' },
				{ text: 'at right angles to each other, and peak at the same moment', correct: true },
				{ text: 'at right angles to each other, and a quarter cycle out of step' },
				{ text: 'both along the direction of travel' }
			],
			explain:
				'E and B are at right angles to each other and to the direction of travel, and rise and fall together ($E = cB$ at every moment).'
		},
		{
			kind: 'choice',
			question:
				'No charge crosses the gap of a charging capacitor, yet a magnetic field circles the gap. What makes it?',
			choices: [
				{ text: 'Charge leaking across the gap' },
				{ text: 'The changing electric field between the plates', correct: true },
				{ text: 'The steady charge on the plates' },
				{ text: 'The magnetic field of the battery' }
			],
			explain:
				'Maxwell’s displacement current $\\varepsilon_0\\,\\Delta\\Phi_E/\\Delta t$: a changing electric field makes a magnetic field, just as a current does.'
		}
	]
};

export default lesson;
