import type { Entity, Tone } from '@dfs/engine';
import { card, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/08-the-standard-model.md
 * No physics kit yet: a proton or neutron is a big faint `circle` holding
 * three quark `counter`s (up = accent, down = blue) joined by gluon zigzags
 * (open `polygon`s); the Standard Model is a grid of `card`s.
 *
 * Numbers: u = +2/3 e, d = −1/3 e; uud = +1, udd = 0, ddd = −1, uuu = +2.
 * Proton 1.007276 u × 931.494 MeV/u = 938.3 MeV; quarks 2.2 + 2.2 + 4.7 = 9.1 MeV
 * = 0.97% of it. Solar neutrinos ≈ 6.5e10 per cm² per s. Free neutron half-life
 * 879 s × ln 2 = 10.2 min. Top quark 172.7 GeV against a gold atom 183.5 GeV.
 */

type Entities = Record<string, Entity>;
type Q = 'u' | 'd' | '?';

const CHARGE: Record<Q, string> = { u: '$+\\tfrac{2}{3}$', d: '$-\\tfrac{1}{3}$', '?': '' };
const QTONE: Record<Q, Tone> = { u: 'accent', d: 'blue', '?': 'unknown' };

/** Quark places for a hadron of radius 140, relative to its centre. */
const SLOTS: [number, number][] = [
	[-55, -50],
	[55, -50],
	[0, 60]
];

/** A wavy gluon line between two quark edges. */
function zigzag(
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	gap: number,
	amp: number
): number[] {
	const len = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const ax = x1 + ux * gap;
	const ay = y1 + uy * gap;
	const span = len - 2 * gap;
	const n = 8;
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const s = (span * i) / n;
		const off = i === 0 || i === n ? 0 : i % 2 ? amp : -amp;
		pts.push(
			Math.round((ax + ux * s - uy * off) * 10) / 10,
			Math.round((ay + uy * s + ux * off) * 10) / 10
		);
	}
	return pts;
}

/**
 * A proton/neutron-like particle: faint circle of radius R at (cx, cy), three
 * quarks (ids `${id}Q0…2`), gluon lines, and optional charge labels.
 */
function hadron(
	id: string,
	cx: number,
	cy: number,
	R: number,
	quarks: Q[],
	tone: Tone,
	o: { charges?: boolean; hi?: number } = {}
): Entities {
	const k = R / 140;
	const qr = Math.round(30 * k);
	const pos = SLOTS.map(([dx, dy]) => [cx + dx * k, cy + dy * k] as const);
	const out: Entities = {
		[`${id}C`]: circle(cx, cy, R, { tone, filled: true })
	};
	const pairs: [number, number][] = [
		[0, 1],
		[0, 2],
		[1, 2]
	];
	pairs.forEach(([a, b], i) => {
		const [x1, y1] = pos[a]!;
		const [x2, y2] = pos[b]!;
		out[`${id}G${i}`] = polygon(zigzag(x1, y1, x2, y2, qr + 3, Math.max(3, 6 * k)), {
			open: true,
			tone: 'teal',
			width: 2
		});
	});
	quarks.forEach((q, i) => {
		const [x, y] = pos[i]!;
		out[`${id}Q${i}`] = counter(x, y, {
			r: qr,
			tone: o.hi === i ? 'result' : QTONE[q],
			text: q === '?' ? '?' : q
		});
	});
	if (o.charges) {
		const at: [number, number][] = [
			[pos[0]![0] - 52, pos[0]![1]],
			[pos[1]![0] + 52, pos[1]![1]],
			[pos[2]![0], pos[2]![1] + 50]
		];
		quarks.forEach((q, i) => {
			if (q === '?') return;
			out[`${id}V${i}`] = text(at[i]![0], at[i]![1], CHARGE[q], { size: 20, tone: QTONE[q] });
		});
	}
	return out;
}

// ── Step 1: zoom chain ─────────────────────────────────────────────────────
function zoomScene(): Entities {
	const out: Entities = {
		atom: circle(100, 200, 55, { tone: 'muted', dashed: true }),
		atomN: counter(100, 200, { r: 6, tone: 'error' }),
		atomE0: counter(100, 145, { r: 7, tone: 'ink' }),
		atomE1: counter(148, 228, { r: 7, tone: 'ink' }),
		atomE2: counter(52, 228, { r: 7, tone: 'ink' }),
		atomL: text(100, 282, 'atom', { size: 18 }),
		atomS: text(100, 308, '$10^{-10}$ m', { size: 16, tone: 'muted' }),
		ar1: segment(165, 200, 250, 200, { tone: 'muted', arrow: 'end' }),
		nucL: text(290, 282, 'nucleus', { size: 18 }),
		nucS: text(290, 308, '$10^{-14}$ m', { size: 16, tone: 'muted' }),
		ar2: segment(330, 200, 425, 200, { tone: 'muted', arrow: 'end' }),
		pro: counter(490, 200, { r: 50, tone: 'error', text: '+' }),
		proL: text(490, 282, 'proton', { size: 18 }),
		proS: text(490, 308, '$10^{-15}$ m', { size: 16, tone: 'muted' }),
		ar3: segment(555, 200, 625, 200, { tone: 'muted', arrow: 'end' }),
		ins: circle(690, 200, 50, { tone: 'unknown', dashed: true }),
		insQ: text(690, 200, '?', { size: 48, tone: 'unknown' }),
		insL: text(690, 282, 'inside?', { size: 18, tone: 'unknown' }),
		insS: text(690, 308, '?', { size: 16, tone: 'unknown' }),
		note: text(400, 385, '1968: fast electrons bounced off hard points inside protons', {
			size: 16,
			tone: 'muted'
		})
	};
	const hex: [number, number][] = [[0, 0]];
	for (let i = 0; i < 6; i++) {
		const a = (i * Math.PI) / 3;
		hex.push([21 * Math.cos(a), 21 * Math.sin(a)]);
	}
	hex.forEach(([dx, dy], i) => {
		const p = i % 2 === 0;
		out[`nu${i}`] = counter(290 + dx, 200 + dy, {
			r: 10,
			tone: p ? 'error' : 'blue',
			...(p ? { text: '+' } : {})
		});
	});
	return out;
}

// ── Steps 2–4: one particle, magnified ─────────────────────────────────────
const HX = 220;
const HY = 225;

const NAMES = ['delta-minus', 'neutron', 'proton', 'delta-plus-plus'];
const SYMBOLS = ['$\\Delta^{-}$', '$n$', '$p$', '$\\Delta^{++}$'];
const TOTALS = ['−1', '0', '+1', '+2'];
const TONES: Tone[] = ['teal', 'blue', 'error', 'accent'];
const LIFE = [
	'falls apart in $< 10^{-23}$ s',
	'alone: about 10 minutes',
	'never seen to decay',
	'falls apart in $< 10^{-23}$ s'
];

/** Quarks for k up quarks (the rest down): ups fill the first slots. */
const recipe = (k: number): Q[] => [0, 1, 2].map((i) => (i < k ? 'u' : 'd'));

/** "+⅔ + ⅔ − ⅓ = +1" in KaTeX. */
function chargeSum(qs: Q[], total: string): string {
	const terms = qs.map((q, i) =>
		q === 'u' ? (i ? '+ \\tfrac23' : '\\tfrac23') : i ? '- \\tfrac13' : '-\\tfrac13'
	);
	return `$${terms.join(' ')} = ${total.replace('−', '-')}$`;
}

function protonScene(): Entities {
	return {
		...hadron('h', HX, HY, 140, ['u', 'u', 'd'], 'error', { charges: true }),
		work: panel(
			440,
			110,
			335,
			[
				'up quark $u$: $+\\tfrac23 e$',
				'up quark $u$: $+\\tfrac23 e$',
				'down quark $d$: $-\\tfrac13 e$',
				'total: $\\tfrac23 + \\tfrac23 - \\tfrac13 = +1$'
			],
			{ title: 'Charge of a proton', size: 18, highlight: 3 }
		)
	};
}

function neutronScene(revealed: boolean): Entities {
	const qs: Q[] = revealed ? ['u', 'd', 'd'] : ['?', '?', '?'];
	return {
		...hadron('h', HX, HY, 140, qs, 'blue', { charges: revealed }),
		work: panel(
			440,
			110,
			335,
			revealed
				? ['quarks: $u$, $d$, $d$', 'total charge: 0', '$\\tfrac23 - \\tfrac13 - \\tfrac13 = 0$']
				: ['quarks: ?, ?, ?', 'total charge: 0', '$= \\ ?$'],
			{ title: 'Charge of a neutron', size: 18, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

function buildScene(k: number) {
	const qs = recipe(k);
	return {
		scene: {
			entities: {
				...hadron('h', HX, HY, 140, qs, TONES[k]!, { charges: true }),
				name: text(608, 80, NAMES[k]!, { size: 28, tone: TONES[k] }),
				sym: text(608, 122, SYMBOLS[k]!, { size: 24 }),
				work: panel(
					440,
					160,
					335,
					[`quarks: ${qs.map((q) => `$${q}$`).join(', ')}`, chargeSum(qs, TOTALS[k]!), LIFE[k]!],
					{ size: 18, highlight: 1 }
				)
			}
		},
		metrics: { particle: NAMES[k]!, recipe: qs.join(''), charge: TOTALS[k]!, kinds: '?' }
	};
}

// ── Step 5: beta decay ─────────────────────────────────────────────────────
function betaScene(): Entities {
	return {
		...hadron('n', 120, 150, 60, ['u', 'd', 'd'], 'blue', { hi: 1 }),
		nL: text(120, 232, 'neutron $udd$', { size: 17 }),
		arr: segment(195, 150, 305, 150, { arrow: 'end' }),
		...hadron('p', 380, 150, 60, ['u', 'u', 'd'], 'error', { hi: 1 }),
		pL: text(380, 232, 'proton $uud$', { size: 17 }),
		eA: segment(445, 135, 508, 116, { tone: 'muted', arrow: 'end' }),
		e: counter(530, 110, { r: 12, tone: 'ink', text: '−' }),
		eL: text(555, 110, 'electron', { size: 17, anchor: 'start' }),
		vA: segment(445, 165, 508, 184, { tone: 'muted', arrow: 'end' }),
		v: counter(530, 190, { r: 12, tone: 'muted' }),
		vL: text(555, 190, 'antineutrino $\\bar\\nu$', { size: 17, anchor: 'start' }),
		work: panel(
			120,
			270,
			560,
			[
				'one quark changes: $d \\to u + e^- + \\bar\\nu$',
				'charge: $-\\tfrac13 = +\\tfrac23 + (-1) + 0$',
				'the weak force does it (carried by a W boson)'
			],
			{ size: 18, highlight: 1 }
		)
	};
}

// ── Step 6: neutrinos ──────────────────────────────────────────────────────
function neutrinoScene(): Entities {
	const out: Entities = {
		sun: counter(80, 200, { r: 45, tone: 'accent' }),
		sunL: text(80, 272, 'Sun', { size: 18 }),
		earth: circle(400, 200, 85, { tone: 'teal', filled: true }),
		earthL: text(400, 312, 'Earth', { size: 18 }),
		nuL: text(230, 115, 'neutrinos', { size: 17, tone: 'muted' }),
		work: panel(
			545,
			90,
			230,
			[
				'electron: charge $-1$',
				'neutrino: charge 0',
				'no quarks inside',
				'65 billion a second',
				'through your thumbnail'
			],
			{ title: 'Leptons', size: 16, highlight: 2 }
		)
	};
	[145, 180, 220, 255].forEach((y, i) => {
		out[`nu${i}`] = segment(135, y, 520, y, { tone: 'muted', dashed: true, arrow: 'end' });
	});
	return out;
}

// ── Step 7: the Standard Model ─────────────────────────────────────────────
const COLS = [85, 205, 325, 450];
const ROWS = [115, 175, 235, 295];
const GRID: [string, Tone][][] = [
	[
		['$u$ up', 'blue'],
		['$c$ charm', 'blue'],
		['$t$ top', 'blue'],
		['$\\gamma$ photon', 'accent']
	],
	[
		['$d$ down', 'blue'],
		['$s$ strange', 'blue'],
		['$b$ bottom', 'blue'],
		['$g$ gluon', 'accent']
	],
	[
		['$e$ electron', 'teal'],
		['$\\mu$ muon', 'teal'],
		['$\\tau$ tau', 'teal'],
		['$W$, $Z$', 'accent']
	],
	[
		['$\\nu_e$ neutrino', 'teal'],
		['$\\nu_\\mu$ neutrino', 'teal'],
		['$\\nu_\\tau$ neutrino', 'teal'],
		['$H$ Higgs', 'result']
	]
];

function modelScene(): Entities {
	const out: Entities = {};
	['1st', '2nd', '3rd', 'forces'].forEach((h, i) => {
		out[`hd${i}`] = text(COLS[i]!, 70, h, { size: 16, tone: 'muted' });
	});
	GRID.forEach((row, r) =>
		row.forEach(([label, tone], c) => {
			out[`k${r}${c}`] = card(COLS[c]!, ROWS[r]!, label, { w: 110, h: 50, tone, size: 15 });
		})
	);
	out.every = polygon([25, 84, 145, 84, 145, 326, 25, 326], {
		open: false,
		fill: 0,
		dashed: true,
		tone: 'result',
		width: 3
	});
	out.everyL = text(85, 348, 'everyday matter', { size: 15, tone: 'result' });
	out.keyQ = text(250, 395, 'quarks', { size: 16, tone: 'blue' });
	out.keyL = text(345, 395, 'leptons', { size: 16, tone: 'teal' });
	out.keyF = text(460, 395, 'force carriers', { size: 16, tone: 'accent' });
	out.work = panel(
		530,
		90,
		245,
		[
			'you: only $u$, $d$ and $e$',
			'2nd, 3rd: heavier copies',
			'they decay in an instant',
			'top quark ≈ a gold atom'
		],
		{ size: 15 }
	);
	return out;
}

// ── Step 8: where is the mass? ─────────────────────────────────────────────
function massScene(): Entities {
	return {
		base: segment(60, 380, 390, 380, { width: 2 }),
		bar: rect(90, 80, 100, 300, { tone: 'error', fill: 0.35 }),
		barV: text(140, 62, '938 MeV', { size: 18, tone: 'error' }),
		barL: text(140, 405, 'proton', { size: 17 }),
		qs: rect(260, 377, 100, 3, { tone: 'accent', fill: 0.9 }),
		qsV: text(310, 355, '9 MeV', { size: 18, tone: 'accent' }),
		qsL: text(310, 405, 'three quarks', { size: 17 }),
		work: panel(
			430,
			90,
			345,
			[
				'proton: $1.0073\\ \\text{u} \\times 931.5 = 938$ MeV',
				'quarks: $2.2 + 2.2 + 4.7 = 9.1$ MeV',
				'$9.1 \\div 938 \\approx 1\\%$',
				'the other 99%: energy, $E = mc^2$'
			],
			{ title: 'Mass as energy', size: 17, highlight: 2 }
		)
	};
}

const RECAP_RULES = [
	'Proton $uud$, neutron $udd$',
	'$u = +\\tfrac23 e$, $d = -\\tfrac13 e$',
	'Beta decay: $d \\to u + e^- + \\bar\\nu$',
	'12 matter particles + force carriers',
	'Quarks: 1% of a proton’s mass'
];

const PROTON = { particle: 'proton', recipe: 'uud', charge: '+1' };

const lesson: LessonInput = {
	id: 'the-standard-model',
	title: 'Quarks, leptons and the Standard Model',
	summary:
		'Protons and neutrons are not the smallest pieces. Open them up, meet the quarks inside, and see the short list of particles that everything is built from.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['isotopes', 'photons'],
	metrics: [
		{ key: 'particle', label: 'Particle' },
		{ key: 'recipe', label: 'Quarks' },
		{ key: 'charge', label: 'Charge' },
		{ key: 'kinds', label: 'Matter particles' }
	],
	goals: [
		{
			text: 'Describe a proton as two up quarks and a down quark, and add their charges',
			step: 2
		},
		{
			text: 'Work out the quark recipe of a neutron and of other three-quark particles from their charge',
			step: 4
		},
		{
			text: 'Explain beta decay as one down quark turning into an up quark, and check that charge is kept',
			step: 5
		},
		{
			text: 'Sort the Standard Model into quarks, leptons and force carriers, and say which ones make up everyday matter',
			step: 7
		},
		{ text: 'Show that the three quarks give only about 1% of a proton’s mass', step: 8 }
	],
	steps: [
		{
			short: 'Smaller still?',
			chapter: 'problem',
			title: 'What is inside a proton?',
			body: [
				'Each zoom has found something smaller. Atoms have a nucleus. The nucleus is made of protons and neutrons, each about $10^{-15}$ m across.',
				'In 1968, physicists in California fired very fast electrons at protons. Most passed through, but some bounced off sharply, as if they had hit <b>small, hard points inside</b>. It was the gold-foil surprise all over again. <b>What is a proton made of?</b>'
			],
			callout: {
				kind: 'concept',
				text: '$10^{-15}$ m is a femtometre: a proton is about 100,000 times smaller than an atom.'
			},
			changes: ['+ zoom chain: atom, nucleus, proton', '+ "?" for what is inside'],
			metrics: { particle: '?', recipe: '?', charge: '?', kinds: '?' },
			scene: { entities: zoomScene() }
		},
		{
			short: 'Three quarks',
			chapter: 'explore',
			title: 'A proton is three quarks',
			body: [
				'The hard points are called <b>quarks</b>. A proton holds three of them: two <b>up quarks</b> ($u$) and one <b>down quark</b> ($d$).',
				'Quarks have charges that are fractions of $e$: an up quark carries $+\\tfrac23 e$ and a down quark $-\\tfrac13 e$. Add the three: $\\tfrac23 + \\tfrac23 - \\tfrac13 = 1$. That is exactly the proton’s charge, $+e$.'
			],
			callout: {
				kind: 'insight',
				text: 'Quarks are held together by the <b>strong force</b>, carried by particles called <b>gluons</b> (from “glue”). It is so strong that no one has ever pulled a quark out on its own.'
			},
			changes: ['− zoom chain', '+ the proton, magnified, with three quarks', '+ charge panel'],
			metrics: { ...PROTON, kinds: '?' },
			scene: { entities: protonScene() }
		},
		{
			short: 'The neutron',
			chapter: 'predict',
			title: 'What is a neutron made of?',
			body: [
				'A neutron has almost the same mass as a proton but <b>no charge</b>. It is also made of three quarks, using only ups and downs. Which three?'
			],
			revealBody: [
				'<b>One up and two downs</b>: $\\tfrac23 - \\tfrac13 - \\tfrac13 = 0$. Swap one $u$ in a proton for a $d$ and you get a neutron.'
			],
			callout: {
				kind: 'warn',
				text: 'A neutron is not a proton with an electron stuck to it. It is three quarks, just like a proton. An electron is far too light and can’t be squeezed inside: the electron of beta decay is made at the moment of the decay.'
			},
			changes: [
				'− proton',
				'+ neutron with three unknown quarks',
				'~ (after you answer) the quarks and the charge sum fill in'
			],
			metrics: { particle: 'neutron', recipe: '?', charge: '0', kinds: '?' },
			predict: {
				question: 'A neutron (charge 0) is made of…',
				choices: [
					{
						text: 'a proton and an electron stuck together',
						hint: 'That was an early guess, but an electron can’t fit inside. A neutron is three quarks, like a proton.'
					},
					{
						text: '$u$, $u$, $d$',
						hint: '$\\tfrac23 + \\tfrac23 - \\tfrac13 = +1$: that is the proton.'
					},
					{ text: '$u$, $d$, $d$', correct: true },
					{
						text: 'three quarks that each have no charge',
						hint: 'Up and down quarks both carry charge. Find a mix of $+\\tfrac23$ and $-\\tfrac13$ that adds to 0.'
					}
				]
			},
			scene: { entities: neutronScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: neutronScene(true) },
							metrics: { particle: 'neutron', recipe: 'udd', charge: '0', kinds: '?' }
						}
					: {}
		},
		{
			short: 'Mix the quarks',
			chapter: 'explore',
			title: 'Build a particle from three quarks',
			body: [
				'Drag the slider to choose how many of the three quarks are up quarks; the rest are down. Watch the total charge.',
				'Two ups make a <b>proton</b> and one up makes a <b>neutron</b>: these are the two that build every nucleus. Three ups or three downs also exist: physicists make them in collisions, but they fall apart in less than $10^{-23}$ s.'
			],
			callout: {
				kind: 'tip',
				text: 'Every three-quark recipe gives a whole-number charge: $-1$, $0$, $+1$ or $+2$. That is why nobody ever sees a charge of $\\tfrac13 e$ on its own.'
			},
			changes: ['~ the neutron becomes a particle you build', '+ “up quarks” slider'],
			metrics: buildScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Up quarks', min: 0, max: 3, step: 1, value: 2 }]
			},
			scene: buildScene(2).scene,
			live: (v) => {
				const k = Math.round(Number(v.k ?? 2));
				return buildScene(Number.isFinite(k) ? Math.max(0, Math.min(3, k)) : 2);
			}
		},
		{
			short: 'Beta decay',
			chapter: 'derive',
			title: 'Beta decay, one quark at a time',
			body: [
				'The alpha, beta and gamma lesson showed that in <b>beta decay</b> a neutron turns into a proton and an electron flies out. Now you can see what really happens: <b>one down quark turns into an up quark</b>.',
				'As it changes, it gives out an electron and a ghostly particle called an <b>antineutrino</b>. Check the charge: $-\\tfrac13 = +\\tfrac23 + (-1) + 0$. Charge is kept, exactly. This change is caused by the <b>weak force</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A free neutron lasts about 10 minutes before it decays like this. Inside stable nuclei, neutrons are held safely and last for ever.'
			},
			changes: [
				'− the build-a-particle slider',
				'+ neutron → proton + electron + antineutrino',
				'+ quark-level working'
			],
			metrics: {
				particle: 'neutron → proton',
				recipe: 'udd → uud',
				charge: '0 → +1 − 1 = 0',
				kinds: '?'
			},
			scene: { entities: betaScene() }
		},
		{
			short: 'Leptons',
			chapter: 'insight',
			title: 'Particles with no quarks at all',
			body: [
				'The electron and the neutrino belong to a second family, the <b>leptons</b> (Greek for “light ones”). They are not made of quarks. As far as anyone can tell, they have <b>no parts at all</b>.',
				'Neutrinos have no charge and almost no mass, and they hardly ever hit anything. The Sun makes them in huge numbers: about <b>65 billion</b> pass through your thumbnail every second, day and night. At night they come up through the whole Earth first.'
			],
			callout: {
				kind: 'insight',
				text: 'To catch a few neutrinos, detectors are built deep underground, away from other particles. India has planned one, the India-based Neutrino Observatory, under a mountain in Tamil Nadu.'
			},
			changes: ['− beta decay', '+ Sun, Earth and neutrinos passing through', '+ leptons panel'],
			metrics: { particle: 'neutrino', recipe: 'none', charge: '0', kinds: '?' },
			scene: { entities: neutrinoScene() }
		},
		{
			short: 'The whole table',
			chapter: 'insight',
			title: 'The Standard Model',
			body: [
				'Physicists have found <b>12 matter particles</b>: 6 quarks and 6 leptons, in three columns called generations. Everything you have ever touched is built from the first column: up quarks, down quarks and electrons.',
				'The other two columns are <b>heavier copies</b> that decay in a split second. The fourth column holds the <b>force carriers</b>: the photon (electric and magnetic forces), the gluon (strong), the W and Z (weak). The Higgs boson, found in 2012, gives the basic particles, like quarks and electrons, their mass. This table is the <b>Standard Model</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Particles like the photon and Higgs are called <b>bosons</b>, after Satyendra Nath Bose of Kolkata, who worked out how photons share energy in 1924.'
			},
			changes: [
				'− Sun, Earth and neutrinos',
				'+ the Standard Model table',
				'+ everyday-matter outline'
			],
			metrics: { particle: '—', recipe: '—', charge: '—', kinds: 12 },
			scene: { entities: modelScene() }
		},
		{
			short: 'Where is the mass?',
			chapter: 'derive',
			title: 'A proton is heavier than its quarks',
			body: [
				'Use the mass-energy lesson’s rule, 1 u of mass is 931.5 MeV, to write masses as energies. A proton is 938 MeV. Its three quarks are only $2.2 + 2.2 + 4.7 = 9.1$ MeV: <b>about 1%</b>.',
				'The other 99% is the <b>energy</b> of the gluons and of the quarks rushing about inside. By $E = mc^2$, energy held in a particle shows up as mass. So most of your mass is trapped energy.'
			],
			callout: {
				kind: 'warn',
				text: 'The mass of something made of parts is not the sum of the parts’ masses. Nuclei weigh a little less than their nucleons; a proton weighs far more than its quarks.'
			},
			changes: ['− the table', '+ proton bar against its quarks', '+ mass-energy working'],
			metrics: { ...PROTON, kinds: 12 },
			scene: { entities: massScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Protons and neutrons are made of <b>quarks</b>: a proton is $uud$, a neutron is $udd$.</li><li>An up quark carries $+\\tfrac23 e$, a down quark $-\\tfrac13 e$; three quarks always add to a whole charge.</li><li><b>Beta decay</b> is one down quark turning into an up quark, giving out an electron and an antineutrino. Charge is kept.</li><li><b>Leptons</b> (electron, neutrino, …) have no quarks and no known parts.</li><li>The <b>Standard Model</b>: 6 quarks, 6 leptons and the force carriers (photon, gluon, W, Z), plus the Higgs. Everyday matter uses only $u$, $d$ and $e$.</li><li>The quarks give only about 1% of a proton’s mass; the rest is energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do physicists find these particles? Accelerators and detectors.'
			},
			changes: ['− mass bars', '+ proton with quarks', '+ recap card'],
			metrics: { ...PROTON, kinds: 12 },
			scene: {
				entities: {
					...hadron('h', 200, 225, 110, ['u', 'u', 'd'], 'error'),
					rules: panel(400, 80, 375, RECAP_RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In beta decay, inside a neutron…',
			choices: [
				{ text: 'an up quark turns into a down quark' },
				{ text: 'a down quark turns into an up quark', correct: true },
				{ text: 'an electron escapes from among the quarks' },
				{ text: 'a quark splits into two' }
			],
			explain:
				'$udd$ becomes $uud$: one down ($-\\tfrac13 e$) becomes an up ($+\\tfrac23 e$), and the electron carries off the extra $-e$.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a lepton?',
			choices: [
				{ text: 'proton' },
				{ text: 'up quark' },
				{ text: 'neutron' },
				{ text: 'electron', correct: true }
			],
			explain:
				'Leptons, like the electron and neutrino, are not made of quarks; protons and neutrons are made of three quarks each.'
		},
		{
			kind: 'choice',
			question: 'Everything you have ever touched is built from…',
			choices: [
				{ text: 'all 6 quarks and 6 leptons' },
				{ text: 'up quarks, down quarks and electrons', correct: true },
				{ text: 'protons, neutrinos and photons' },
				{ text: 'top and bottom quarks only' }
			],
			explain: 'Everyday matter uses only the first column: $u$, $d$ and $e$.'
		}
	]
};

export default lesson;
