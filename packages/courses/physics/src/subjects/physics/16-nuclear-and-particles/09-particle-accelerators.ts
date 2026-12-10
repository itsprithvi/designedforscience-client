import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/09-particle-accelerators.md
 * No physics kit yet: the LHC ring is a `circle` with beam `arc`s; a linac is a
 * row of faint `rect`s; the speed bar is a `rect` of width 600·v/c; detector
 * tracks are open `polygon`s computed here from r = p/(qB).
 *
 * Numbers: e = 1.6e-19 C, c = 3.00e8 m/s, proton 938.3 MeV. Speeds from
 * γ = 1 + E/938.3 MeV: 450 GeV → 99.99978% (649 m/s short of c), 6.8 TeV →
 * 99.999999% (2.9 m/s short). p = E/c = 3.6e-15 kg m/s; r = p/(qB) at 8.1 T
 * = 2.8 km. CMS 3.8 T: 1 GeV → 0.88 m, 5 GeV → 4.4 m; tracker 1.1 m = 130 units.
 */

type Entities = Record<string, Entity>;

// ── The ring (steps 1 and 8) ───────────────────────────────────────────────
function ring(cx: number, cy: number, R: number): Entities {
	return {
		ring: circle(cx, cy, R, { tone: 'teal' }),
		bIn: arc(cx, cy, R - 0.12 * R, 200, 330, { tone: 'accent', arrow: true }),
		bOut: arc(cx, cy, R + 0.12 * R, 160, 30, { tone: 'blue', arrow: true }),
		ringL: text(cx, cy, '27 km round', { size: 20 })
	};
}

// ── Step 2: linac ──────────────────────────────────────────────────────────
function linacScene(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++)
		out[`tube${i}`] = rect(40 + 150 * i, 130, 110, 40, { tone: 'muted', fill: 0.2 });
	for (let i = 0; i < 4; i++) {
		const gx = 170 + 150 * i;
		out[`gapE${i}`] = text(gx, 108, '+1 MeV', { size: 16, tone: 'result' });
		out[`gapV${i}`] = text(gx, 194, '1 MV', { size: 15, tone: 'muted' });
	}
	out.p = counter(470, 150, { r: 12, tone: 'error', text: '+' });
	out.pA = segment(486, 150, 530, 150, { tone: 'error', arrow: 'end' });
	out.work = panel(
		120,
		232,
		560,
		[
			'energy gained $= qV$',
			'$= (1.6 \\times 10^{-19}\\ \\text{C})(1 \\times 10^{6}\\ \\text{V})$',
			'$= 1.6 \\times 10^{-13}$ J $= 1$ MeV per gap',
			'10 gaps of 1 MV: 10 MeV'
		],
		{ size: 18, highlight: 3 }
	);
	return out;
}

// ── Step 3: 15 times the energy ────────────────────────────────────────────
function energyScene(revealed: boolean): Entities {
	return {
		base: segment(60, 380, 340, 380, { width: 2 }),
		bar1: rect(80, 360, 90, 20, { tone: 'blue', fill: 0.4 }),
		bar1V: text(125, 342, '450 GeV', { size: 18, tone: 'blue' }),
		bar1L: text(125, 405, 'going in', { size: 16, tone: 'muted' }),
		bar2: rect(220, 80, 90, 300, { tone: 'accent', fill: 0.4 }),
		bar2V: text(265, 62, '6.8 TeV', { size: 18, tone: 'accent' }),
		bar2L: text(265, 405, 'at the top', { size: 16, tone: 'muted' }),
		work: panel(
			400,
			120,
			375,
			revealed
				? ['at 450 GeV: 99.99978% of $c$', 'at 6.8 TeV: 99.999999% of $c$', 'gain: about 650 m/s']
				: ['at 450 GeV: 99.99978% of $c$', 'at 6.8 TeV: ?'],
			{ title: 'Speed', size: 18, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

// ── Step 4: chasing light ──────────────────────────────────────────────────
/** Energy settings: label, v/c, speed shown, "short of light by". */
const LEVELS: [string, number, string, string][] = [
	['1 MeV', 0.0461, '4.6%', '286,000 km/s'],
	['10 MeV', 0.1448, '14%', '257,000 km/s'],
	['100 MeV', 0.4282, '43%', '172,000 km/s'],
	['1 GeV', 0.875, '88%', '37,000 km/s'],
	['10 GeV', 0.9963, '99.6%', '1,100 km/s'],
	['450 GeV', 0.9999978, '99.99978%', '650 m/s'],
	['6.8 TeV', 0.99999999, '99.999999%', '2.9 m/s']
];

function speedState(i: number) {
	const [E, beta, pct, short] = LEVELS[i]!;
	return {
		scene: {
			entities: {
				eBig: text(380, 110, E, { size: 30, tone: 'accent' }),
				track: segment(80, 200, 680, 200, { tone: 'muted', width: 2 }),
				zero: text(80, 248, '0', { size: 15, tone: 'muted' }),
				bar: rect(80, 180, Math.max(4, 600 * beta), 40, { tone: 'accent', fill: 0.45 }),
				cLine: segment(680, 160, 680, 240, { tone: 'error', dashed: true }),
				cL: text(680, 142, '$c$', { size: 22, tone: 'error' }),
				work: panel(
					160,
					270,
					480,
					[`energy: ${E}`, `speed: ${pct} of $c$`, `short of light by: ${short}`],
					{ size: 18, highlight: 1 }
				)
			}
		},
		metrics: { E, v: `${pct} of c`, r: '?', B: '?' }
	};
}

// ── Step 5: bending ────────────────────────────────────────────────────────
function bendScene(): Entities {
	const out: Entities = {
		arcRing: arc(230, 330, 200, 20, 160, { tone: 'teal' }),
		p: counter(230, 130, { r: 10, tone: 'error', text: '+' }),
		vA: segment(246, 130, 320, 130, { tone: 'accent', arrow: 'end' }),
		vL: text(285, 110, '$v$', { size: 20, tone: 'accent' }),
		fA: segment(230, 144, 230, 205, { tone: 'error', arrow: 'end' }),
		fL: text(250, 178, '$F$', { size: 20, tone: 'error' }),
		toC: text(230, 228, 'towards the centre', { size: 15, tone: 'muted' }),
		mL: text(130, 262, 'magnets', { size: 15, tone: 'blue' }),
		bL: text(230, 300, '$B$ = 8.1 T', { size: 18 }),
		work: panel(
			440,
			60,
			335,
			[
				'$r = \\dfrac{p}{qB}$, where $p = mv$',
				'near light speed: $p \\approx \\dfrac{E}{c}$',
				'$p = \\dfrac{(6.8 \\times 10^{12})(1.6 \\times 10^{-19})\\ \\text{J}}{3.00 \\times 10^{8}\\ \\text{m/s}}$',
				'$= 3.6 \\times 10^{-15}$ kg m/s',
				'$r = \\dfrac{3.6 \\times 10^{-15}}{(1.6 \\times 10^{-19})(8.1)} = 2.8$ km'
			],
			{ title: 'Bending radius', size: 16, highlight: 4 }
		)
	};
	[
		[25, 40],
		[50, 65],
		[115, 130],
		[140, 155]
	].forEach(([a, b], i) => {
		out[`mag${i}`] = arc(230, 330, 214, a!, b!, { tone: 'blue' });
	});
	return out;
}

// ── Step 6: collision ──────────────────────────────────────────────────────
function smashScene(): Entities {
	const out: Entities = {
		pL: counter(90, 180, { r: 12, tone: 'error', text: '+' }),
		pLA: segment(108, 180, 330, 180, { tone: 'error', arrow: 'end' }),
		pLE: text(210, 156, '6.8 TeV', { size: 17, tone: 'error' }),
		pR: counter(710, 180, { r: 12, tone: 'error', text: '+' }),
		pRA: segment(692, 180, 470, 180, { tone: 'error', arrow: 'end' }),
		pRE: text(590, 156, '6.8 TeV', { size: 17, tone: 'error' }),
		hit: counter(400, 180, { r: 8, tone: 'result' }),
		work: panel(
			150,
			272,
			500,
			[
				'crash energy: $6.8 + 6.8 = 13.6$ TeV',
				'Higgs boson: 125 GeV $= 0.125$ TeV',
				'$E = mc^2$: energy becomes new mass'
			],
			{ size: 18, highlight: 2 }
		)
	};
	const tones: Tone[] = ['accent', 'blue', 'teal', 'result', 'accent', 'blue', 'teal', 'result'];
	[25, 65, 110, 150, 210, 250, 295, 335].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		const len = i % 2 ? 62 : 72;
		const x = 400 + len * Math.cos(a);
		const y = 180 - len * Math.sin(a);
		const x0 = 400 + 12 * Math.cos(a);
		const y0 = 180 - 12 * Math.sin(a);
		out[`tr${i}`] = segment(round(x0), round(y0), round(x), round(y), { tone: tones[i], width: 2 });
		out[`trE${i}`] = counter(round(x), round(y), { r: 5, tone: tones[i] });
	});
	return out;
}

const round = (v: number) => Math.round(v * 10) / 10;

// ── Step 7: detector ───────────────────────────────────────────────────────
const OX = 230;
const OY = 235;
const TRACKER = 130; // 1.1 m
const UNITS_PER_M = TRACKER / 1.1;

type Kind = 'e' | 'pos' | 'fast' | 'gamma';

const KINDS: Record<
	Kind,
	{ q: number; rM: number; E: string; lines: string[]; r: string; v: string }
> = {
	e: {
		q: -1,
		rM: 0.877,
		E: '1 GeV',
		r: '0.88 m',
		v: '≈ c',
		lines: ['charge: $-e$', 'bends: anticlockwise', '$r = p/(qB) = 0.88$ m']
	},
	pos: {
		q: 1,
		rM: 0.877,
		E: '1 GeV',
		r: '0.88 m',
		v: '≈ c',
		lines: ['charge: $+e$', 'bends: clockwise', '$r = p/(qB) = 0.88$ m']
	},
	fast: {
		q: -1,
		rM: 4.386,
		E: '5 GeV',
		r: '4.4 m',
		v: '≈ c',
		lines: ['charge: $-e$', 'bends: anticlockwise, gently', '$r = p/(qB) = 4.4$ m']
	},
	gamma: {
		q: 0,
		rM: 0,
		E: '1 GeV',
		r: '—',
		v: 'c',
		lines: ['charge: 0', 'no bend, and no track', 'seen only in the calorimeter']
	}
};

/** Track (scene points) of a charge q leaving the centre at 60°, radius R units. */
function track(q: number, R: number): { pts: number[]; ex: number; ey: number } {
	const th = (60 * Math.PI) / 180;
	if (q === 0) return { pts: [], ex: Math.cos(th), ey: Math.sin(th) };
	const beta = th - (q * Math.PI) / 2;
	const cx = R * Math.cos(beta);
	const cy = R * Math.sin(beta);
	const a0 = beta + Math.PI;
	const phiMax = 2 * Math.asin(Math.min(1, TRACKER / (2 * R)));
	const pts: number[] = [];
	let mx = 0;
	let my = 0;
	const n = 30;
	for (let i = 0; i <= n; i++) {
		const a = a0 - q * phiMax * (i / n);
		mx = cx + R * Math.cos(a);
		my = cy + R * Math.sin(a);
		pts.push(round(OX + mx), round(OY - my));
	}
	const d = Math.hypot(mx, my);
	return { pts, ex: mx / d, ey: my / d };
}

function detectorState(kind: Kind) {
	const k = KINDS[kind];
	const { pts, ex, ey } = track(k.q, k.rM * UNITS_PER_M);
	const entities: Entities = {
		cal1: circle(OX, OY, 145, { tone: 'accent' }),
		cal2: circle(OX, OY, 175, { tone: 'accent' }),
		calL: text(OX, 42, 'calorimeter', { size: 15, tone: 'accent' }),
		trk: circle(OX, OY, TRACKER, { tone: 'muted', dashed: true }),
		trkL: text(OX, 330, 'tracker', { size: 15, tone: 'muted' }),
		hitPt: counter(OX, OY, { r: 4, tone: 'ink' }),
		flash: counter(round(OX + 160 * ex), round(OY - 160 * ey), { r: 7, tone: 'result' }),
		work: panel(440, 90, 335, k.lines, { title: 'This particle', size: 17, highlight: 2 }),
		note1: text(607, 262, 'field 3.8 T, out of the screen', { size: 15, tone: 'muted' }),
		note2: text(607, 290, 'tracker radius 1.1 m', { size: 15, tone: 'muted' })
	};
	if (pts.length)
		entities.path = polygon(pts, { open: true, tone: k.q > 0 ? 'error' : 'blue', width: 3 });
	return {
		scene: { entities },
		metrics: { E: k.E, v: k.v, r: k.r, B: '3.8 T' }
	};
}

const RECAP_RULES = [
	'Voltage: energy gained $= qV$',
	'Near $c$: more energy, hardly more speed',
	'Magnets bend: $r = p/(qB)$',
	'Crash energy → new particles',
	'Track: bend → charge, radius → momentum'
];

const LHC = { E: '6.8 TeV', v: '99.999999% of c', r: '2.8 km', B: '8.1 T' };

const lesson: LessonInput = {
	id: 'particle-accelerators',
	title: 'Accelerators and detectors',
	summary:
		'Why does the Large Hadron Collider need a tunnel 27 km round? Speed protons up, bend them round, smash them together and read the tracks of what comes out.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['the-standard-model', 'charges-in-magnetic-fields'],
	metrics: [
		{ key: 'E', label: 'Energy' },
		{ key: 'v', label: 'Speed' },
		{ key: 'r', label: 'Radius' },
		{ key: 'B', label: 'Field' }
	],
	goals: [
		{ text: 'Find the energy a voltage gives a charged particle, in eV and in joules', step: 2 },
		{ text: 'Explain why more energy hardly raises a fast proton’s speed', step: 4 },
		{ text: 'Use $r = \\dfrac{p}{qB}$ to explain the size of the LHC ring', step: 5 },
		{ text: 'Explain how a collision turns energy into new, heavier particles', step: 6 },
		{
			text: 'Read a detector track: the sign of the charge from the bend, the momentum from the radius',
			step: 7
		}
	],
	steps: [
		{
			short: 'The 27 km ring',
			chapter: 'problem',
			title: 'Why build a ring 27 km round?',
			body: [
				'At CERN, on the border of France and Switzerland, a tunnel <b>27 km round</b> lies about 100 m underground. It holds the Large Hadron Collider, the LHC. Two beams of protons race round it in opposite directions, 11,245 laps every second, and smash into each other.',
				'<b>Why does the ring have to be so huge?</b> And how do physicists see what comes out of the crash?'
			],
			callout: {
				kind: 'concept',
				text: 'India became an associate member of CERN in 2017. Indian physicists and engineers helped build CMS, one of the LHC’s two giant detectors.'
			},
			changes: ['+ the LHC ring and two beams', '+ two detectors', '+ the question'],
			metrics: { E: '?', v: '?', r: '?', B: '?' },
			scene: {
				entities: {
					...ring(230, 225, 150),
					cms: rect(220, 65, 20, 20, { tone: 'ink', fill: 0.8 }),
					cmsL: text(230, 110, 'CMS', { size: 16 }),
					atlas: rect(220, 365, 20, 20, { tone: 'ink', fill: 0.8 }),
					atlasL: text(230, 335, 'ATLAS', { size: 16 }),
					f1: text(600, 90, '100 m underground', { size: 18 }),
					f2: text(600, 125, 'two beams, opposite ways', { size: 18 }),
					f3: text(600, 160, '11,245 laps a second', { size: 18 }),
					q: text(600, 250, '?', { size: 56, tone: 'unknown' }),
					q2: text(600, 330, 'Why so big?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Push with a voltage',
			chapter: 'derive',
			title: 'Speeding up with a voltage',
			body: [
				'From the electric potential lesson: a charge $q$ that crosses a voltage $V$ gains energy $qV$. A proton crossing 1 million volts gains <b>1 MeV</b>, which is $1.6 \\times 10^{-13}$ J.',
				'A <b>linear accelerator</b> lines up gap after gap. The voltages flip at just the right moments, so every gap pushes the proton forwards. Ten gaps of 1 MV give it 10 MeV, and it is already moving at $4.3 \\times 10^7$ m/s, 14% of the speed of light.'
			],
			callout: {
				kind: 'tip',
				text: 'Bigger units for bigger machines: 1 GeV = 1,000 MeV and 1 TeV = 1,000 GeV. Indus-2, at Indore, speeds electrons up to 2.5 GeV to make bright X-rays for research.'
			},
			changes: ['− the ring', '+ a linac with a proton', '+ energy working'],
			metrics: { E: '10 MeV', v: '?', r: '?', B: '?' },
			scene: { entities: linacScene() }
		},
		{
			short: 'Faster and faster?',
			chapter: 'predict',
			title: '15 times the energy: how much faster?',
			body: [
				'Protons enter the LHC already carrying 450 GeV, moving at 99.99978% of the speed of light. The ring then raises their energy to 6.8 TeV, about <b>15 times as much</b>. How much faster do they go?'
			],
			revealBody: [
				'<b>Hardly faster at all.</b> At 450 GeV a proton is 650 m/s slower than light. At 6.8 TeV it is only 2.9 m/s slower. Fifteen times the energy bought about <b>650 m/s</b>, a 0.0002% rise in speed.'
			],
			callout: {
				kind: 'warn',
				text: 'More energy does not always mean much more speed. $\\tfrac12 mv^2$ works for slow things, but near light speed it fails. Nothing with mass reaches the speed of light, however much energy it is given.'
			},
			changes: [
				'− the linac',
				'+ energy bars',
				'+ speed panel',
				'~ (after you answer) the new speed fills in'
			],
			metrics: { E: '450 GeV → 6.8 TeV', v: '99.99978% of c → ?', r: '?', B: '?' },
			predict: {
				question: 'With 15 times the energy, the protons go…',
				choices: [
					{
						text: '15 times faster',
						hint: 'They already move at 99.99978% of light speed. 15 times faster would be far beyond it.'
					},
					{
						text: 'about 4 times faster, since energy is $\\tfrac12 mv^2$',
						hint: 'That rule works for slow things. 4 times 99.99978% of $c$ would still be faster than light.'
					},
					{
						text: 'faster than light',
						hint: 'No particle with mass has ever been measured going faster than light, however much energy it had.'
					},
					{ text: 'only about 650 m/s faster', correct: true }
				]
			},
			scene: { entities: energyScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: energyScene(true) },
							metrics: { E: '450 GeV → 6.8 TeV', v: '99.999999% of c', r: '?', B: '?' }
						}
					: {}
		},
		{
			short: 'Chasing light',
			chapter: 'explore',
			title: 'Push the energy up, watch the speed',
			body: [
				'Drag the slider from 1 MeV up to the LHC’s 6.8 TeV. Every step multiplies the energy by 10 or more.',
				'At first the speed shoots up. Past about 1 GeV, the bar can hardly grow: the speed <b>creeps closer and closer to $c$</b> but never gets there. At 6.8 TeV a proton would lose a race against light by just 2.9 m every second.'
			],
			callout: {
				kind: 'insight',
				text: 'The extra energy is not wasted. It makes the proton harder to stop and harder to turn: its <b>momentum</b> keeps growing. That is what the magnets must fight. The relativity module explains why.'
			},
			changes: ['− energy bars', '+ speed bar against light speed', '+ energy slider'],
			metrics: speedState(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'lvl', label: 'Energy', min: 0, max: 6, step: 1, value: 6 }]
			},
			scene: speedState(6).scene,
			live: (v) => {
				const i = Math.round(Number(v.lvl ?? 6));
				return speedState(Number.isFinite(i) ? Math.max(0, Math.min(6, i)) : 6);
			}
		},
		{
			short: 'Bending the beam',
			chapter: 'derive',
			title: 'Why the ring is so big',
			body: [
				'The magnets don’t speed the protons up; they steer them round. From the cyclotron lesson, a charge in a field $B$ circles with radius $r = \\dfrac{mv}{qB}$, and $mv$ is its <b>momentum</b> $p$. Near light speed, momentum keeps growing with energy: $p \\approx E/c$.',
				'For 6.8 TeV protons and magnets of 8.1 T, $r$ = <b>2.8 km</b>. A circle that size is 17.6 km round. Add straight sections for speeding up and for the detectors, and you get the 27 km ring. More energy, or weaker magnets, would need an even bigger ring.'
			],
			callout: {
				kind: 'tip',
				text: 'The LHC’s 1,232 bending magnets are superconducting, cooled to 1.9 K ($-271$ °C). Their field is over 100,000 times stronger than Earth’s.'
			},
			changes: [
				'− speed bar and slider',
				'+ a stretch of the ring with magnets',
				'+ bending-radius working'
			],
			metrics: { ...LHC },
			scene: { entities: bendScene() }
		},
		{
			short: 'Smash!',
			chapter: 'insight',
			title: 'Energy into new particles',
			body: [
				'The two beams meet head-on, so the energy of both protons goes into the crash: <b>13.6 TeV</b>. By $E = mc^2$, energy can turn into mass. The crash makes <b>new particles</b> that were not inside the protons at all.',
				'Some are far heavier than a proton. In 2012, the LHC made Higgs bosons this way: each has a mass-energy of 125 GeV, 133 times a proton’s. They decay at once, and the detectors catch the pieces.'
			],
			callout: {
				kind: 'insight',
				text: 'The LHC makes about a billion collisions every second, and only about 1 in a billion makes a Higgs boson. Computers must pick out the rare ones.'
			},
			changes: ['− the ring stretch', '+ head-on collision and burst', '+ collision energy panel'],
			metrics: { ...LHC, E: '6.8 TeV each, 13.6 TeV together' },
			scene: { entities: smashScene() }
		},
		{
			short: 'Reading the tracks',
			chapter: 'explore',
			title: 'What the detector sees',
			body: [
				'Round each crash point sits a detector as big as a building. Its inner part, the <b>tracker</b>, records the path of every charged particle, while a strong magnet (3.8 T in CMS) bends the paths. Switch between the particles.',
				'The <b>direction</b> of the bend tells you the sign of the charge. The <b>radius</b> tells you the momentum: $r = p/(qB)$. A 1 GeV electron curls round on a 0.88 m circle; a 5 GeV one is bent far less.'
			],
			callout: {
				kind: 'warn',
				text: 'No track does not mean nothing was there. A photon has no charge, so it crosses the tracker unseen and shows up only when it dumps its energy in the calorimeter.'
			},
			changes: [
				'− collision',
				'+ detector, end-on',
				'+ a track for the chosen particle',
				'+ particle switch'
			],
			metrics: detectorState('e').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Particle',
				value: 'e',
				options: [
					{ value: 'e', label: 'electron, 1 GeV' },
					{ value: 'pos', label: 'positron, 1 GeV' },
					{ value: 'fast', label: 'electron, 5 GeV' },
					{ value: 'gamma', label: 'photon, 1 GeV' }
				]
			},
			scene: detectorState('e').scene,
			live: (v) => {
				const k = String(v.kind ?? 'e');
				return detectorState(k in KINDS ? (k as Kind) : 'e');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A voltage speeds a charge up: energy gained $= qV$. A proton across 1 MV gains 1 MeV.</li><li>Near the speed of light, more energy adds <b>hardly any speed</b>, but the momentum keeps growing.</li><li>Magnets steer the beam round with $r = p/(qB)$: high-energy protons need strong magnets and a <b>huge ring</b>.</li><li>In a head-on collision the energy turns into <b>new particles</b> ($E = mc^2$), like the Higgs boson.</li><li>In a detector’s magnetic field, the bend of a track gives the <b>sign of the charge</b> and its radius gives the <b>momentum</b>. Neutral particles leave no track.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: from the nucleus to the electrons in solids. Conductors, insulators and semiconductors, the start of electronics.'
			},
			changes: ['− detector', '+ the LHC ring', '+ recap card'],
			metrics: { ...LHC },
			scene: {
				entities: {
					...ring(190, 225, 120),
					rules: panel(360, 80, 415, RECAP_RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An alpha particle (charge $+2e$) is sped up across 1.0 MV. How much energy does it gain, in MeV?',
			answer: 2,
			unit: 'MeV',
			explain: 'Energy gained $= qV = 2e \\times 1.0$ MV $= 2.0$ MeV.'
		},
		{
			kind: 'choice',
			question:
				'A proton already moving at 99.99% of the speed of light has its energy doubled. Its speed…',
			choices: [
				{ text: 'doubles' },
				{ text: 'goes beyond the speed of light' },
				{ text: 'hardly changes, but its momentum about doubles', correct: true },
				{ text: 'drops' }
			],
			explain:
				'Near $c$, extra energy adds almost no speed; it goes into momentum, which is why the ring’s magnets must get stronger.'
		},
		{
			kind: 'choice',
			question:
				'In a detector, two tracks bend the same way, but one curls in a much smaller circle. That particle has…',
			choices: [
				{ text: 'the opposite charge' },
				{ text: 'much less momentum', correct: true },
				{ text: 'no charge' },
				{ text: 'much more momentum' }
			],
			explain:
				'$r = p/(qB)$: the same field and the same sign of charge, so a smaller radius means less momentum.'
		}
	]
};

export default lesson;
