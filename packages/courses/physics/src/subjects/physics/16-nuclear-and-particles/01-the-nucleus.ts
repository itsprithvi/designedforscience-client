import type { Entity } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	panel,
	plot,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/01-the-nucleus.md
 * No physics kit yet: the source, foil and screen are a box, a thin rectangle
 * and a dashed circle; alpha paths past a nucleus are computed here from
 * Coulomb's law (step-by-step, RK4) and drawn with `plot` on a frame whose
 * units are femtometres (1 fm = 10⁻¹⁵ m).
 *
 * Numbers (k = 8.99e9, e = 1.602e-19 C, 7.7 MeV alphas on gold, charges 2e
 * and 79e): closest head-on distance d = kq₁q₂/E = 2.955e-14 m = 29.5 fm;
 * push there 41.8 N; turn angle for an aim b is 2·atan(d / 2b).
 */

type Entities = Record<string, Entity>;

/** Closest head-on distance, fm. */
const D = 29.5;
/** Turn angle (degrees, whole) for an alpha aimed b fm off-centre. */
const turnOf = (b: number) =>
	b <= 0 ? 180 : Math.round((2 * Math.atan(D / (2 * b)) * 180) / Math.PI);

const SIZE = '< 3 × 10⁻¹⁴ m';
const BACK = '1 in 8,000';
const STRAIGHT = 'almost all';

/**
 * Path (x, y pairs in fm) of an alpha coming in from the left along y = b,
 * repelled by a nucleus at the origin. Units: speed 1, so a head-on alpha
 * stops at r = D when the repulsion constant is D / 2.
 */
function trajectory(b: number): number[] {
	const K = D / 2;
	const acc = (x: number, y: number): [number, number] => {
		const r = Math.hypot(x, y);
		const f = K / (r * r * r);
		return [f * x, f * y];
	};
	let x = -2000;
	let y = b;
	let vx = 1;
	let vy = 0;
	const pts: number[] = [];
	for (let i = 0; i < 20000; i++) {
		if (x > -230 && x < 230 && y > -100 && y < 290)
			pts.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10);
		const r = Math.hypot(x, y);
		if (r > 2100 && x * vx + y * vy > 0) break;
		const h = Math.min(20, Math.max(0.05, r * 0.01));
		const [ax1, ay1] = acc(x, y);
		const [ax2, ay2] = acc(x + (h / 2) * vx, y + (h / 2) * vy);
		const [ax3, ay3] = acc(x + (h / 2) * (vx + (h / 2) * ax1), y + (h / 2) * (vy + (h / 2) * ay1));
		const [ax4, ay4] = acc(x + h * (vx + (h / 2) * ax2), y + h * (vy + (h / 2) * ay2));
		const nx = x + h * vx + ((h * h) / 6) * (ax1 + ax2 + ax3);
		const ny = y + h * vy + ((h * h) / 6) * (ay1 + ay2 + ay3);
		vx += (h / 6) * (ax1 + 2 * ax2 + 2 * ax3 + ax4);
		vy += (h / 6) * (ay1 + 2 * ay2 + 2 * ay3 + ay4);
		x = nx;
		y = ny;
	}
	return pts;
}

// ── Steps 1–3: source, foil and screen ─────────────────────────────────────
const FX = 360; // foil centre
const FY = 225;
const SR = 160; // screen radius

function setup(): Entities {
	return {
		src: rect(30, 200, 70, 50, { tone: 'muted', fill: 0.4 }),
		srcL1: text(65, 268, 'alpha', { size: 14, tone: 'muted' }),
		srcL2: text(65, 288, 'source', { size: 14, tone: 'muted' }),
		beam: segment(100, FY, FX - 8, FY, { tone: 'accent', width: 3, arrow: 'end' }),
		beamL: text(150, 207, 'alphas', { size: 15, tone: 'accent' }),
		foil: rect(FX - 5, 120, 10, 210, { tone: 'unknown', fill: 0.6 }),
		foilL: text(FX, 105, 'gold foil', { size: 15 }),
		screen: circle(FX, FY, SR, { tone: 'muted', dashed: true }),
		screenL: text(FX, 410, 'screen', { size: 15, tone: 'muted' })
	};
}

/** Paths leaving the foil at these angles (degrees, 0 = straight on), with flashes on the screen. */
const PATHS = [0, 6, -5, 25, 150];

function paths(): Entities {
	const out: Entities = {};
	PATHS.forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		const back = Math.abs(deg) > 90;
		const x0 = back ? FX - 6 : FX + 6;
		out[`p${i}`] = segment(x0, FY, FX + (SR - 8) * Math.cos(a), FY - (SR - 8) * Math.sin(a), {
			tone: back ? 'result' : 'accent',
			width: 2.5,
			arrow: 'end'
		});
		out[`f${i}`] = counter(FX + SR * Math.cos(a), FY - SR * Math.sin(a), {
			r: 6,
			tone: 'result'
		});
	});
	return out;
}

const RESULTS = [
	{ front: 'Straight through?', back: 'Straight: almost all', tone: 'result' as const },
	{ front: 'Turned a lot?', back: 'Turned a lot: a few', tone: 'accent' as const },
	{ front: 'Bounced back?', back: `Bounced back: ${BACK}`, tone: 'result' as const }
];

function resultCards(revealed: boolean): Entities {
	const out: Entities = {};
	RESULTS.forEach((r, i) => {
		out[`r${i}`] = card(663, 150 + i * 72, r.front, {
			w: 228,
			h: 56,
			size: 16,
			tone: 'unknown',
			back: r.back,
			backTone: r.tone,
			flip: revealed ? 1 : 0
		});
	});
	return out;
}

function sawScene(revealed: boolean): Entities {
	return { ...setup(), ...resultCards(revealed), ...(revealed ? paths() : {}) };
}

// Step 2: the watermelon atom, magnified.
const SEEDS: [number, number][] = [
	[-45, -40],
	[15, -58],
	[55, -15],
	[-5, 5],
	[-55, 20],
	[35, 40],
	[-20, 55],
	[60, 30]
];

function watermelon(cx: number, cy: number, r: number, prefix: string): Entities {
	const out: Entities = {
		[`${prefix}Ball`]: circle(cx, cy, r, { tone: 'error', filled: true })
	};
	const k = r / 90;
	SEEDS.forEach(([dx, dy], i) => {
		out[`${prefix}E${i}`] = counter(cx + dx * k, cy + dy * k, {
			r: 6 * Math.max(k, 0.8),
			tone: 'ink'
		});
	});
	return out;
}

// ── Steps 4 and 6: one nucleus, zoomed in, in femtometres ──────────────────
const F: Frame = {
	x: 30,
	y: 30,
	w: 460,
	h: 390,
	xmin: -200,
	xmax: 200,
	ymin: -80,
	ymax: -80 + 390 / 1.15
};
const NX = sx(F, 0);
const NY = sy(F, 0);
const GHOSTS = [10, 30, 60, 100, 150];
const ghostPaths = GHOSTS.map((b) => trajectory(b));

/** A short arrow at the place the path leaves the frame, pointing the way the alpha goes. */
function arrowAtEnd(pts: number[], f: Frame, id: string): Entities {
	const inside: number[] = [];
	for (let i = 0; i + 1 < pts.length; i += 2) {
		const x = pts[i]!;
		const y = pts[i + 1]!;
		if (x > f.xmin + 6 && x < f.xmax - 6 && y > f.ymin + 6 && y < f.ymax - 6) inside.push(i);
	}
	const last = inside.at(-1);
	if (last === undefined) return {};
	// Walk back along the path about 25 fm for the arrow's tail.
	let j = last;
	while (j >= 2 && Math.hypot(pts[last]! - pts[j]!, pts[last + 1]! - pts[j + 1]!) < 25) j -= 2;
	return {
		[id]: segment(sx(f, pts[j]!), sy(f, pts[j + 1]!), sx(f, pts[last]!), sy(f, pts[last + 1]!), {
			tone: 'accent',
			width: 3,
			arrow: 'end'
		})
	};
}

function nucleus(): Entities {
	return {
		nuc: counter(NX, NY, { r: 9, tone: 'error', text: '+' }),
		nucL: text(NX + 42, NY + 17, 'gold nucleus', { size: 15, anchor: 'start', tone: 'error' })
	};
}

function aimScene(b: number) {
	const pts = trajectory(b);
	const out: Entities = { ...nucleus() };
	ghostPaths.forEach((g, i) => {
		out[`g${i}`] = plot(F, g, { tone: 'muted', width: 2, alpha: 0.3 });
	});
	out.path = plot(F, pts, { tone: 'accent' });
	Object.assign(out, arrowAtEnd(pts, F, 'tip'));
	out.alpha = counter(sx(F, -170), sy(F, b), { r: 7, tone: 'accent' });
	out.work = panel(520, 60, 255, [`aimed ${b} fm off-centre`, `turned by ${turnOf(b)}°`], {
		title: 'This alpha',
		size: 17,
		highlight: 1
	});
	out.n1 = text(648, 210, '$1\\ \\text{fm} = 10^{-15}$ m', { size: 16 });
	out.n2 = text(648, 260, 'The atom’s edge is', { size: 15, tone: 'muted' });
	out.n3 = text(648, 284, '144,000 fm away,', { size: 15, tone: 'muted' });
	out.n4 = text(648, 308, 'far off this picture.', { size: 15, tone: 'muted' });
	return {
		scene: { entities: out },
		metrics: { straight: STRAIGHT, back: BACK, turn: `${turnOf(b)}°`, size: '?' }
	};
}

function headOnScene(): Entities {
	const pts = trajectory(0);
	return {
		...nucleus(),
		path: plot(F, pts, { tone: 'accent' }),
		...arrowAtEnd(pts, F, 'tip'),
		alpha: counter(sx(F, -170), sy(F, 0), { r: 7, tone: 'accent' }),
		stop: circle(NX, NY, D * 1.15, { tone: 'result', dashed: true }),
		stopL: text(NX, NY - 52, 'alpha stops here', { size: 15, tone: 'result' }),
		work: panel(
			470,
			40,
			305,
			[
				'$E$ = 7.7 MeV $= 1.23 \\times 10^{-12}$ J',
				'stored: $U = kq_1q_2/r$',
				'stops when $U = E$',
				'$r = \\dfrac{(8.99 \\times 10^9)(2e)(79e)}{1.23 \\times 10^{-12}}$',
				'$r = 3.0 \\times 10^{-14}$ m'
			],
			{ title: 'Energy', size: 16, highlight: 4 }
		)
	};
}

// ── Step 5: spread out against squeezed ────────────────────────────────────
const F5: Frame = {
	x: 400,
	y: 40,
	w: 380,
	h: 210,
	xmin: -170,
	xmax: 170,
	ymin: -60,
	ymax: -60 + 210 * (340 / 380)
};

function squeezeScene(): Entities {
	const pts = trajectory(10);
	// The closest point: the push there points straight away from the nucleus.
	let best = 0;
	for (let i = 0; i + 1 < pts.length; i += 2)
		if (Math.hypot(pts[i]!, pts[i + 1]!) < Math.hypot(pts[best]!, pts[best + 1]!)) best = i;
	const px = sx(F5, pts[best]!);
	const py = sy(F5, pts[best + 1]!);
	const cx = sx(F5, 0);
	const cy = sy(F5, 0);
	const len = Math.hypot(px - cx, py - cy);
	const ux = (px - cx) / len;
	const uy = (py - cy) / len;
	return {
		...watermelon(190, 150, 95, 'wm'),
		wPath1: segment(35, 120, 190, 120, { tone: 'accent', width: 2.5 }),
		wPath2: segment(190, 120, 345, 117, { tone: 'accent', width: 2.5, arrow: 'end' }),
		wPush: segment(190, 120, 190, 96, { tone: 'result', width: 3, arrow: 'end' }),
		wL1: text(190, 270, 'spread out', { size: 17 }),
		wL2: text(190, 294, 'biggest push: $1.8 \\times 10^{-6}$ N', { size: 15, tone: 'muted' }),
		nuc: counter(cx, cy, { r: 9, tone: 'error', text: '+' }),
		path: plot(F5, pts, { tone: 'accent' }),
		...arrowAtEnd(pts, F5, 'tip'),
		push: segment(px, py, px + ux * 70, py + uy * 70, { tone: 'result', width: 4, arrow: 'end' }),
		pushL: text(px + ux * 70 - 12, py + uy * 70 - 16, 'push: 42 N', {
			size: 15,
			tone: 'result',
			anchor: 'end'
		}),
		nL1: text(590, 270, 'squeezed', { size: 17 }),
		nL2: text(590, 294, 'alpha gets 5,000 times closer', { size: 15, tone: 'muted' }),
		work: panel(
			120,
			330,
			560,
			[
				'$F = kq_1q_2/r^2$: halve $r$ and the push is 4 times bigger',
				'$(1.44 \\times 10^{-10} \\div 3.0 \\times 10^{-14})^2 \\approx$ 24 million times bigger'
			],
			{ size: 16 }
		)
	};
}

// ── Step 7: the atom as a cricket ground ───────────────────────────────────
function groundScene(): Entities {
	return {
		top: text(230, 32, 'a gold atom as wide as a cricket ground: 150 m', { size: 15 }),
		ground: circle(230, 225, 170, { tone: 'teal', filled: true }),
		pitch: rect(226.5, 201.5, 7, 47, { tone: 'muted', fill: 0.5 }),
		nuc: counter(230, 225, { r: 4, tone: 'error' }),
		nucL1: text(230, 290, 'the nucleus: a 7 mm pea', { size: 15, tone: 'error' }),
		nucL2: text(230, 313, '(drawn far too big)', { size: 14, tone: 'muted' }),
		work: panel(
			450,
			110,
			320,
			[
				'atom: $2.9 \\times 10^{-10}$ m across',
				'nucleus: $1.4 \\times 10^{-14}$ m across',
				'about 20,000 times smaller',
				'99.98% of the mass'
			],
			{ title: 'Gold atom', size: 16, highlight: 3 }
		)
	};
}

// ── Step 8: Rutherford's atom ──────────────────────────────────────────────
const ORBITERS: [number, number][] = [
	[-90, -70],
	[60, -105],
	[115, -10],
	[40, 95],
	[-70, 85],
	[-120, 10],
	[95, 70],
	[-20, -120]
];

function rutherfordAtom(): Entities {
	const out: Entities = {
		edge: circle(170, 225, 140, { tone: 'muted', dashed: true }),
		nuc: counter(170, 225, { r: 10, tone: 'error', text: '+' }),
		atomL: text(170, 395, 'mostly empty space', { size: 15, tone: 'muted' })
	};
	ORBITERS.forEach(([dx, dy], i) => {
		out[`o${i}`] = counter(170 + dx, 225 + dy, { r: 5, tone: 'ink', alpha: 0.5 });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'the-nucleus',
	title: 'Rutherford’s gold foil: finding the nucleus',
	summary:
		'Fire tiny charged bullets at gold leaf and a few bounce straight back. That surprise showed every atom has a tiny, heavy heart.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['coulombs-law', 'powers-of-ten'],
	metrics: [
		{ key: 'straight', label: 'Straight on' },
		{ key: 'back', label: 'Bounce back' },
		{ key: 'turn', label: 'Turned by' },
		{ key: 'size', label: 'Nucleus' }
	],
	goals: [
		{ text: 'Describe the gold-foil experiment and what Geiger and Marsden saw', step: 3 },
		{ text: 'Aim an alpha at a nucleus and see how its path depends on the aim', step: 4 },
		{
			text: 'Use Coulomb’s law to explain why only a tiny, concentrated charge can turn an alpha back',
			step: 5
		},
		{
			text: 'Use energy to show the nucleus’s radius is less than $3 \\times 10^{-14}$ m, and picture its size',
			step: 7
		}
	],
	steps: [
		{
			short: 'Bullets at gold',
			chapter: 'problem',
			title: 'What happens when you fire alphas at gold?',
			body: [
				'Some atoms shoot out tiny particles called <b>alphas</b>. Each alpha has a positive charge of $2e$ and flies at about 19,000 km every second.',
				'In 1909, Hans Geiger and Ernest Marsden fired alphas at gold leaf about 700 atoms thick. A screen around it gave a tiny flash wherever an alpha hit. <b>Where do the alphas go?</b>'
			],
			callout: {
				kind: 'concept',
				text: '$e$ is the size of the charge on one electron, $1.6 \\times 10^{-19}$ C. An alpha’s charge is $+2e$.'
			},
			changes: ['+ alpha source and beam', '+ gold foil', '+ screen'],
			metrics: { straight: '?', back: '?', turn: '?', size: '?' },
			scene: {
				entities: {
					...setup(),
					q: text(440, FY, '?', { size: 48, tone: 'unknown' }),
					q1: text(650, 140, 'Where do the', { size: 24 }),
					q2: text(650, 175, 'alphas go?', { size: 24 }),
					note: text(650, 250, 'foil: about 700 atoms thick', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'The watermelon atom',
			chapter: 'explore',
			title: 'The best guess in 1909',
			body: [
				'Scientists knew atoms contain tiny <b>electrons</b> with negative charge. The rest of the atom has to be positive, so that the whole atom has no charge.',
				'J. J. Thomson guessed that the positive charge is <b>spread evenly</b> through the atom, with electrons dotted inside like seeds in a watermelon. (In England it was called the plum-pudding model.)'
			],
			callout: {
				kind: 'insight',
				text: 'Spread out like that, the charge would only nudge each alpha by a tiny fraction of a degree. Every alpha should go almost straight through.'
			},
			changes: ['− “?”', '+ a magnified “watermelon” atom'],
			metrics: { straight: '?', back: '?', turn: '?', size: '?' },
			scene: {
				entities: {
					...setup(),
					link: segment(FX + 8, 200, 570, 215, { tone: 'muted', dashed: true }),
					wmT: text(660, 108, 'one gold atom, magnified', { size: 16 }),
					...watermelon(660, 220, 90, 'wm'),
					wmL1: text(660, 340, 'positive charge, spread out', { size: 14, tone: 'error' }),
					wmL2: text(660, 364, 'electrons dotted inside', { size: 14 })
				}
			}
		},
		{
			short: 'What they saw',
			chapter: 'predict',
			title: 'What did the flashes show?',
			body: [
				'Gold is a dense, heavy metal. The watermelon model says every alpha goes almost straight through. What did Geiger and Marsden actually see?'
			],
			revealBody: [
				'<b>Almost all</b> the alphas went straight through, as if the gold were not there. A few were turned through big angles.',
				'And about <b>1 alpha in 8,000 bounced back</b>. Rutherford said it was like firing a cannon shell at tissue paper and having it come back at you.'
			],
			changes: [
				'− magnified atom',
				'+ three possible results',
				'~ (after you answer) the paths and the flashes appear'
			],
			metrics: { straight: '?', back: '?', turn: '?', size: '?' },
			predict: {
				question: 'Firing alphas at the gold foil, they found that…',
				choices: [
					{
						text: 'every alpha bounced off: gold is solid metal',
						hint: 'The foil is about 700 atoms thick, yet the screen behind it flashed almost as if the foil weren’t there.'
					},
					{
						text: 'every alpha went almost straight through, as the watermelon model said',
						hint: 'That was the expected result. The surprise was that some alphas came back towards the source.'
					},
					{
						text: 'almost all went straight through, but a few bounced back',
						correct: true
					},
					{
						text: 'the alphas stopped inside the foil',
						hint: 'The foil is very thin, so alphas reach the screen. Think about where on the screen the flashes appeared.'
					}
				]
			},
			scene: { entities: sawScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sawScene(true) },
							metrics: { straight: STRAIGHT, back: BACK, turn: '?', size: '?' }
						}
					: {}
		},
		{
			short: 'Aim at a nucleus',
			chapter: 'explore',
			title: 'Aim one alpha',
			body: [
				'Rutherford guessed that all the positive charge sits in a <b>tiny centre</b>, which he called the <b>nucleus</b>. Here one alpha flies past a gold nucleus. Drag the slider to change how far off-centre it is aimed.',
				'Aimed far off-centre, the alpha is turned a little. Aimed close, it swings round. Aimed dead centre, it <b>comes straight back</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The alpha never touches the nucleus. Both are positive, so they repel: the electric push turns the alpha round from a distance, like a magnet pushing another magnet away.'
			},
			changes: [
				'− foil, source and screen',
				'+ one gold nucleus, zoomed in',
				'+ an alpha’s path, with an aim slider'
			],
			metrics: aimScene(60).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'aim', label: 'Aim off-centre (fm)', min: 0, max: 150, step: 5, value: 60 }
				]
			},
			scene: aimScene(60).scene,
			live: (v) => aimScene(Number(v.aim))
		},
		{
			short: 'Squeeze the charge',
			chapter: 'derive',
			title: 'Why only a tiny nucleus can turn an alpha back',
			body: [
				'Coulomb’s law says the push between two charges is $F = kq_1q_2/r^2$. Halve the distance and the push is 4 times bigger.',
				'In the watermelon atom, the alpha can never get closer to all the charge than the atom’s edge. The biggest push is $1.8 \\times 10^{-6}$ N, far too weak to turn a fast alpha. Squeeze the same charge into a tiny nucleus and the alpha can get <b>5,000 times closer</b>. The push grows about <b>24 million times</b>, to 42 N.'
			],
			callout: {
				kind: 'insight',
				text: 'And the electrons? An alpha is about 7,300 times heavier than an electron. Electrons can’t turn it, any more than dust can turn a cricket ball.'
			},
			changes: [
				'− the aim slider',
				'+ watermelon atom and nucleus, side by side',
				'+ Coulomb’s-law working'
			],
			metrics: { straight: STRAIGHT, back: BACK, turn: '180°', size: '?' },
			scene: { entities: squeezeScene() }
		},
		{
			short: 'How small?',
			chapter: 'derive',
			title: 'How close can an alpha get?',
			body: [
				'Fired head-on, the alpha slows down as it pushes against the repulsion, like a ball rolling up a hill. Its <b>motion energy</b> turns into stored electric energy, $U = kq_1q_2/r$. It stops when all of it has turned.',
				'With 7.7 MeV of motion energy, that happens at $r = 3.0 \\times 10^{-14}$ m. The alpha turned back without touching, so the nucleus must end closer in than this: <b>its radius is less than $3 \\times 10^{-14}$ m</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'An MeV (mega-electronvolt) is a tiny unit of energy used for particles: $1\\ \\text{MeV} = 1.6 \\times 10^{-13}$ J. Units check: $\\text{N m}^2/\\text{C}^2 \\times \\text{C} \\times \\text{C} \\div \\text{J} = \\text{N m}^2 \\div \\text{N m} = \\text{m}$.'
			},
			changes: [
				'− side-by-side pictures',
				'+ head-on path and stopping circle',
				'+ energy working'
			],
			metrics: { straight: STRAIGHT, back: BACK, turn: '180°', size: SIZE },
			scene: { entities: headOnScene() }
		},
		{
			short: 'A pea in a stadium',
			chapter: 'insight',
			title: 'Almost all empty space',
			body: [
				'Later measurements show a gold nucleus is about $1.4 \\times 10^{-14}$ m across, and the whole atom is about 20,000 times wider. If an atom were as wide as a cricket ground, its nucleus would be a <b>7 mm pea</b> on the centre spot.',
				'Yet the nucleus holds <b>99.98%</b> of the atom’s mass. The electrons fill the rest of the space, and they weigh almost nothing.'
			],
			callout: {
				kind: 'warn',
				text: 'Matter is not solid all the way through. Your desk is almost all empty space. It feels solid because the electrons in your hand and in the desk push each other away.'
			},
			changes: ['− zoomed nucleus', '+ the atom as a cricket ground', '+ sizes panel'],
			metrics: { straight: STRAIGHT, back: BACK, turn: '180°', size: SIZE },
			scene: { entities: groundScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Alphas fired at gold foil: <b>almost all go straight through</b>, about 1 in 8,000 bounces back.</li><li>So an atom is <b>mostly empty space</b>, with its positive charge and almost all its mass in a tiny <b>nucleus</b>.</li><li>Coulomb’s law: squeezing the charge lets the alpha get very close, so the push becomes huge.</li><li>The alpha never touches the nucleus: the repulsion turns it from a distance.</li><li>Energy shows the gold nucleus’s radius is less than $3 \\times 10^{-14}$ m; the atom is about 20,000 times wider.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what is the nucleus made of? Protons, neutrons and isotopes.'
			},
			changes: ['− cricket ground', '+ Rutherford’s atom', '+ recap card'],
			metrics: { straight: STRAIGHT, back: BACK, turn: '180°', size: SIZE },
			scene: {
				entities: {
					...rutherfordAtom(),
					rules: panel(
						340,
						60,
						430,
						[
							'Almost all alphas go straight through',
							'About 1 in 8,000 bounces back',
							'An atom is mostly empty space',
							'Nucleus: all the + charge, 99.98% of the mass',
							'Nucleus radius $< 3 \\times 10^{-14}$ m'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Almost all the alphas went straight through the gold foil. This shows that…',
			choices: [
				{ text: 'gold atoms are mostly empty space', correct: true },
				{ text: 'alphas have no charge' },
				{ text: 'gold atoms are very soft' },
				{ text: 'the foil had holes in it' }
			],
			explain:
				'The alphas met nothing in their way, so most of each atom must be empty, with its mass packed into a tiny nucleus.'
		},
		{
			kind: 'choice',
			question: 'Why did a few alphas bounce straight back?',
			choices: [
				{ text: 'They hit electrons and stuck to them' },
				{ text: 'A tiny, heavy, positive nucleus repelled them strongly', correct: true },
				{ text: 'They hit the back of the foil and reflected' },
				{ text: 'The gold atoms were negatively charged' }
			],
			explain:
				'An alpha that heads almost straight at the small, massive, positive nucleus gets very close, where the Coulomb push is huge.'
		},
		{
			kind: 'number',
			question:
				'An atom is about 20,000 times wider than its nucleus. If the nucleus were a 1 cm marble, how wide would the atom be, in metres?',
			answer: 200,
			unit: 'm',
			explain:
				'$20{,}000 \\times 1$ cm $= 20{,}000$ cm $= 200$ m, about the size of a big cricket ground.'
		}
	]
};

export default lesson;
