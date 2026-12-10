import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/ozone-hole.md
 * Notation as in 14-organic-foundations/07-alkanes-and-radicals: radicals
 * $\ce{Cl^.}$, $\ce{ClO^.}$; C–Cl 340 kJ/mol; `curly()` and `fishHook()` are
 * the same arc helpers; the loop is drawn as in that lesson's chain step.
 * ΔH as in 12-kinetics-and-equilibrium/04-catalysts: unchanged by a catalyst.
 *
 * Numbers (python3), ΔfH (kJ/mol): O 249.2, O3 142.7, Cl 121.3, ClO 101.6.
 * Cl + O3 → ClO + O2: −162.4; ClO + O → Cl + O2: −229.5; sum −391.9 = direct
 * O3 + O → 2O2. 340 kJ/mol ↔ 119 738 / 340 = 352 nm. Slider: loops 10^k,
 * O3 destroyed = loops, O2 made = 2 × loops. “Up to about 100,000” as quoted
 * by the US EPA. No kit entity fits the sky: Sun, ozone band, ground, spray
 * can and ice cloud are `circle`, `rect` and `segment`.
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
function curly(ax: number, ay: number, bx: number, by: number, h: number): Entity {
	const { cx, cy, r, a0, sweep } = arcThrough(ax, ay, bx, by, h);
	return arc(cx, cy, r, a0, a0 + sweep, { arrow: true, tone: 'accent' });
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

/** The Sun: a filled circle with eight rays. */
function sun(cx: number, cy: number, r = 26): Entities {
	const out: Entities = { sun: circle(cx, cy, r, { tone: 'given', filled: true }) };
	for (let k = 0; k < 8; k++) {
		const a = (k * Math.PI) / 4;
		out[`ray${k}`] = segment(
			cx + (r + 8) * Math.cos(a),
			cy + (r + 8) * Math.sin(a),
			cx + (r + 20) * Math.cos(a),
			cy + (r + 20) * Math.sin(a),
			{ tone: 'given' }
		);
	}
	return out;
}

/** Ozone: three O atoms, bent. */
const ozone = (x: number, y: number) =>
	molecule(
		x,
		y,
		spec(
			[
				['O', -44, 16],
				['O', 0, -12],
				['O', 44, 16]
			],
			[0, 1, 2, 1, 2, 1]
		),
		{ mode: 'ball', r: 24 }
	);

/**
 * The two-radical loop: Cl• on top, ClO• below, centre (cx, cy), scale s.
 * Down the left: + O3, out O2. Up the right: + O, out O2.
 */
function loop(cx: number, cy: number, s = 1): Entities {
	const P = (x: number, y: number): [number, number] => [cx + x * s, cy + y * s];
	const [c1x, c1y] = P(0, -90);
	const [c2x, c2y] = P(0, 90);
	const [l1x, l1y] = P(-40, -60);
	const [l2x, l2y] = P(-40, 60);
	const [r1x, r1y] = P(40, 60);
	const [r2x, r2y] = P(40, -60);
	const [t1x, t1y] = P(-110, 0);
	const [t2x, t2y] = P(110, 0);
	const sz = s < 1 ? 22 : 26;
	const lz = s < 1 ? 15 : 16;
	return {
		rCl: text(c1x, c1y, '$\\ce{Cl^.}$', { size: sz }),
		rClO: text(c2x, c2y, '$\\ce{ClO^.}$', { size: sz }),
		loopL: curly(l1x, l1y, l2x, l2y, 50 * s),
		loopR: curly(r1x, r1y, r2x, r2y, 50 * s),
		loopLt: text(t1x - 10 * s, t1y - 14 * s, '+ $\\ce{O3}$', { size: lz, anchor: 'end' }),
		loopLb: text(t1x - 10 * s, t1y + 14 * s, 'out $\\ce{O2}$', { size: lz, anchor: 'end' }),
		loopRt: text(t2x + 10 * s, t2y - 14 * s, '+ $\\ce{O}$', { size: lz, anchor: 'start' }),
		loopRb: text(t2x + 10 * s, t2y + 14 * s, 'out $\\ce{O2}$', { size: lz, anchor: 'start' })
	};
}

// ── Step 1: the sky ─────────────────────────────────────────────────────────
function sky(): Entities {
	const out: Entities = {
		...sun(80, 80),
		uvL: text(450, 32, 'ultraviolet from the Sun', { size: 16, tone: 'accent' }),
		band: rect(180, 110, 580, 50, { tone: 'blue', fill: 0.3, width: 1.5 }),
		bandL: text(470, 135, 'ozone layer, about 15–35 km up', { size: 17 }),
		stop: text(470, 182, 'most ultraviolet stops here', { size: 15, tone: 'muted' }),
		ground: rect(40, 385, 720, 35, { tone: 'muted', fill: 0.35, width: 1.5 }),
		groundL: text(620, 402, 'ground', { size: 15, tone: 'muted' }),
		can: rect(90, 300, 36, 80, { tone: 'muted', fill: 0.5, width: 1.5 }),
		canTop: rect(99, 288, 18, 12, { tone: 'ink', fill: 0.7, width: 1.5 }),
		canL: text(140, 350, 'old CFC spray can', { size: 15, anchor: 'start' }),
		drift: segment(122, 280, 222, 168, { width: 2.5, dashed: true, arrow: 'end' }),
		driftL: text(192, 232, 'CFCs drift up over years', { size: 15, anchor: 'start' }),
		cl: text(590, 250, 'chlorine: a few parts per billion', { size: 16 }),
		o3: text(590, 282, 'ozone: a few parts per million', { size: 16 }),
		q: text(590, 330, 'ozone destroyed by one Cl atom: ?', { size: 17, tone: 'unknown' })
	};
	[300, 470, 640].forEach((x, i) => {
		out[`uv${i}`] = segment(x, 50, x, 104, { width: 2.5, arrow: 'end', tone: 'accent' });
	});
	return out;
}

// ── Step 2: a CFC splits ────────────────────────────────────────────────────
function cfc(): Entities {
	return {
		mol: molecule(
			0,
			0,
			spec(
				[
					['C', 180, 220],
					['F', 180, 150],
					['Cl', 115, 220],
					['F', 180, 290],
					['Cl', 280, 220]
				],
				[0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
			),
			{ mode: 'letters' }
		),
		...fishHook('f1', 232, 211, 198, 203, 14, 1),
		...fishHook('f2', 232, 229, 266, 237, 14, -1),
		uv: segment(310, 110, 258, 184, { width: 2.5, arrow: 'end', tone: 'accent' }),
		uvL: text(320, 96, 'UV', { size: 17, tone: 'accent' }),
		molL: text(195, 345, 'dichlorodifluoromethane', { size: 16 }),
		molL2: text(195, 372, '(CFC-12)', { size: 15, tone: 'muted' }),
		card: panel(
			400,
			100,
			370,
			[
				'$\\ce{CF2Cl2 -> CF2Cl^. + Cl^.}$',
				'breaks C–Cl: 340 kJ/mol',
				'absorbs only UV below about 220 nm',
				'that light is found only high up'
			],
			{ title: 'Ultraviolet splits a CFC', size: 17, lineH: 40, highlight: 0 }
		)
	};
}

// ── Step 3: what happens to the chlorine? ───────────────────────────────────
function guess(revealed: boolean): Entities {
	const card = panel(
		440,
		90,
		330,
		revealed
			? [
					'$\\ce{Cl^. + O3 -> ClO^. + O2}$',
					'$\\ce{ClO^. + O -> Cl^. + O2}$',
					'the same $\\ce{Cl^.}$ comes back',
					'ready for the next ozone'
				]
			: [
					'$\\ce{Cl^. + O3 -> ClO^. + O2}$',
					'$\\ce{ClO^.}$ is still a radical',
					'then it meets an O atom',
					'$\\ce{ClO^. + O -> ? + O2}$'
				],
		{
			title: 'The first two moves',
			size: 17,
			lineH: 42,
			...(revealed ? { highlight: 2 } : {})
		}
	);
	if (revealed) return { ...loop(230, 225), card };
	return {
		cl: text(110, 220, '$\\ce{Cl^.}$', { size: 26 }),
		arr: segment(150, 220, 222, 220, { width: 2.5, arrow: 'end' }),
		oz: ozone(300, 222),
		ozL: text(300, 280, 'ozone, $\\ce{O3}$', { size: 16 }),
		card
	};
}

// ── Step 4: add the loop ────────────────────────────────────────────────────
function sum(): Entities {
	return {
		work: panel(
			60,
			50,
			680,
			[
				'$\\ce{Cl^. + O3 -> ClO^. + O2}$    ΔH = −162',
				'$\\ce{ClO^. + O -> Cl^. + O2}$    ΔH = −230',
				'$\\ce{Cl^.}$ and $\\ce{ClO^.}$ appear on both sides: cancel',
				'$\\ce{O3 + O -> 2O2}$    ΔH = −392',
				'the same as without chlorine'
			],
			{ title: 'Add the two steps (ΔH in kJ/mol)', size: 19, lineH: 40, highlight: 3 }
		),
		cat: text(400, 340, 'chlorine in at the start, out at the end: a catalyst', {
			size: 19,
			tone: 'result'
		}),
		words: text(400, 385, 'ozone + oxygen atom → two oxygen molecules', {
			size: 17,
			tone: 'muted'
		})
	};
}

// ── Step 5: round and round ─────────────────────────────────────────────────
const TICKS = ['1', '10', '100', '1,000', '10,000', '100,000'];
const TICKS2 = ['2', '20', '200', '2,000', '20,000', '200,000'];
const SX = 130;
const SU = 104;

function rounds(kRaw: number) {
	const k = Math.min(5, Math.max(0, Math.round(kRaw)));
	const n = TICKS[k]!;
	const e: Entities = {
		...loop(200, 160, 0.8),
		card: panel(
			420,
			50,
			350,
			[
				`times round the loop: ${n}`,
				`ozone destroyed: ${n}`,
				`oxygen made: ${TICKS2[k]} $\\ce{O2}$`,
				'chlorine used up: none'
			],
			{ title: 'One chlorine atom', size: 17, lineH: 40, highlight: 1 }
		),
		strip: rect(SX - 40, 340, 5 * SU + 80, 44, { tone: 'accent', fill: 0.12, width: 1.5 }),
		ptr: segment(SX + k * SU, 296, SX + k * SU, 336, { width: 3, arrow: 'end', tone: 'result' }),
		cap: text(400, 412, 'ozone molecules destroyed by one $\\ce{Cl^.}$', {
			size: 15,
			tone: 'muted'
		})
	};
	TICKS.forEach((t, i) => {
		e[`tk${i}`] = text(SX + i * SU, 362, t, { size: 15, tone: i === k ? 'result' : 'ink' });
	});
	return {
		scene: { entities: e },
		metrics: { o3: n, cl: 'none', dh: '−392 kJ/mol' }
	};
}

// ── Step 6: locked away ─────────────────────────────────────────────────────
function locked(): Entities {
	const puffs: [number, number, number][] = [
		[570, 250, 34],
		[615, 232, 42],
		[665, 250, 34],
		[615, 268, 30]
	];
	const out: Entities = {
		card: panel(
			30,
			70,
			420,
			[
				'$\\ce{Cl^. + CH4 -> HCl + CH3^.}$',
				'$\\ce{ClO^. + NO2 -> ClONO2}$',
				'on ice clouds over Antarctica:',
				'$\\ce{HCl + ClONO2 -> Cl2 + HNO3}$',
				'spring sunlight: $\\ce{Cl2 -> 2Cl^.}$'
			],
			{ title: 'Locked away, for a while', size: 17, lineH: 42, highlight: 3 }
		),
		...sun(615, 100, 22),
		sunL: text(680, 100, 'spring', { size: 15, anchor: 'start' }),
		cloudL: text(615, 325, 'ice clouds, below about −78 °C', { size: 16 }),
		free: text(615, 370, 'chlorine set free all at once', { size: 17, tone: 'result' })
	};
	puffs.forEach(([x, y, r], i) => {
		out[`puff${i}`] = circle(x, y, r, { tone: 'blue', filled: true });
	});
	return out;
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
const RULES = [
	'UV splits a CFC: $\\ce{Cl^.}$',
	'$\\ce{Cl^. + O3 -> ClO^. + O2}$',
	'$\\ce{ClO^. + O -> Cl^. + O2}$',
	'overall: $\\ce{O3 + O -> 2O2}$',
	'Cl is a catalyst: not used up',
	'up to about 100,000 $\\ce{O3}$ each'
];

const study: CaseStudyInput = {
	category: 'planet',
	uses: ['alkanes-and-radicals', 'catalysts'],
	lesson: {
		id: 'ozone-hole',
		title: 'How one chlorine atom wrecks the ozone',
		summary:
			'High above Antarctica, a few chlorine atoms tear a hole in the ozone layer every spring. Follow one chlorine radical round its loop and count how much ozone it destroys.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'o3', label: 'Ozone per Cl atom' },
			{ key: 'cl', label: 'Chlorine used up' },
			{ key: 'dh', label: 'ΔH overall' }
		],
		steps: [
			{
				short: 'A hole in the sky',
				chapter: 'problem',
				title: 'How much ozone can one chlorine atom destroy?',
				body: [
					'High in the sky, 15 to 35 km up, a thin spread of <b>ozone</b>, $\\ce{O3}$, soaks up most of the Sun’s ultraviolet light. Since the 1980s, the ozone over Antarctica has thinned every spring: in the worst years, to about a third of its usual amount.',
					'The cause was chlorine from CFCs, gases once used in fridges and spray cans. Up there, chlorine is only a few parts per billion, while ozone is about a thousand times more plentiful. <b>How can so little chlorine destroy so much ozone?</b>'
				],
				callout: {
					kind: 'concept',
					text: 'Ozone is a form of oxygen with three atoms instead of two. Ultraviolet light causes sunburn and skin cancer, so less ozone means more of it reaches the ground.'
				},
				changes: [
					'+ the Sun and the ozone layer',
					'+ a spray can, CFCs drifting up',
					'+ the question'
				],
				metrics: { o3: '?', cl: '?', dh: '?' },
				scene: { entities: sky() }
			},
			{
				short: 'Light frees chlorine',
				chapter: 'insight',
				title: 'Ultraviolet splits a CFC',
				body: [
					'CFCs are as unreactive as the alkanes they are built from: at the ground they last for decades. Slowly they drift up into the stratosphere, the layer of air above about 15 km.',
					'Up there, hard ultraviolet light splits a C–Cl bond <b>homolytically</b>: each atom keeps one electron, as the fish-hook arrows show. Out comes a chlorine radical, $\\ce{Cl^.}$, just like the initiation step in the alkanes lesson.'
				],
				callout: {
					kind: 'concept',
					text: 'Light below 352 nm carries the 340 kJ/mol needed, but a CFC molecule soaks up only light shorter than about 220 nm. Oxygen and ozone soak that light up before it gets low, so CFCs break up only once they climb high into the stratosphere.'
				},
				changes: [
					'− the sky picture',
					'+ a CFC molecule',
					'+ fish-hook arrows on a C–Cl bond',
					'+ the initiation equation'
				],
				metrics: { o3: '?', cl: '?', dh: '?' },
				scene: { entities: cfc() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'What happens to the chlorine?',
				body: [
					'A chlorine radical meets an ozone molecule and pulls one oxygen atom off it: $\\ce{Cl^. + O3 -> ClO^. + O2}$. The chlorine monoxide, $\\ce{ClO^.}$, still has an unpaired electron.',
					'High up, ultraviolet light also splits some oxygen and ozone into single oxygen atoms, O. When $\\ce{ClO^.}$ meets one of them, what happens to the chlorine?'
				],
				revealBody: [
					'<b>It comes back.</b> The oxygen atom takes the O from $\\ce{ClO^.}$ to make $\\ce{O2}$, and leaves the chlorine radical free again: $\\ce{ClO^. + O -> Cl^. + O2}$. A radical in, a radical out: it is a propagation loop, like the one in the alkanes lesson.'
				],
				changes: [
					'+ a chlorine radical and an ozone molecule',
					'+ a card',
					'~ (after you answer) the loop and the second equation'
				],
				metrics: { o3: '?', cl: '?', dh: '?' },
				predict: {
					question: 'After both moves, what has become of the chlorine?',
					choices: [
						{
							text: 'It is stuck as $\\ce{ClO}$: one chlorine atom, one ozone',
							hint: '$\\ce{ClO^.}$ is a radical, hungry for a partner. An oxygen atom pulls its O away to make $\\ce{O2}$. What is left?'
						},
						{
							text: 'It is used up, like any reactant',
							hint: 'Count the chlorine atoms: one goes into the first move, and one comes out of the second.'
						},
						{ text: 'It comes back as $\\ce{Cl^.}$, ready for another ozone', correct: true }
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { o3: '1 per loop', cl: 'none', dh: '?' }
							}
						: {}
			},
			{
				short: 'Adding the loop',
				chapter: 'derive',
				title: 'The chlorine cancels out',
				body: [
					'Add the two moves. $\\ce{Cl^.}$ and $\\ce{ClO^.}$ each appear once on the left and once on the right, so they cancel. What is left is $\\ce{O3 + O -> 2O2}$: one ozone molecule destroyed each time round. Check: 4 O atoms on each side.',
					'The chlorine is not in the overall equation and is <b>not used up</b>. That is exactly what a catalyst is. As the catalysts lesson showed, ΔH is the same with or without it: −162 + (−230) = <b>−392 kJ/mol</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Don’t count chlorine like a reactant, one atom for one ozone. A catalyst is handed back after every turn, so parts per billion of chlorine can wreck parts per million of ozone.'
				},
				changes: ['− the loop', '+ the two steps added up', '+ chlorine is a catalyst'],
				metrics: { o3: '1 per loop', cl: 'none', dh: '−392 kJ/mol' },
				scene: { entities: sum() }
			},
			{
				short: 'Round and round',
				chapter: 'explore',
				title: 'Drag the number of loops',
				body: [
					'Drag the slider. Each notch sends the same chlorine atom round the loop ten times as often. Every turn destroys one ozone molecule and makes two oxygen molecules, and the chlorine is still there at the end.',
					'Before something finally locks it away, one chlorine atom can go round <b>up to about 100,000 times</b>.'
				],
				changes: [
					'− the working card',
					'+ the loop and a counting card',
					'+ a ×10 strip and a slider'
				],
				metrics: rounds(0).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'k', label: 'Loops (each notch ×10)', min: 0, max: 5, step: 1, value: 0 }
					]
				},
				scene: rounds(0).scene,
				live: (v) => rounds(Number(v.k) || 0)
			},
			{
				short: 'Locked away',
				chapter: 'insight',
				title: 'What stops the chain, and why Antarctica',
				body: [
					'The chain stops when chlorine is locked into a molecule that is not a radical. A chlorine radical can take an H atom from methane, the same move as in the alkanes lesson, making HCl. $\\ce{ClO^.}$ can join nitrogen dioxide to make chlorine nitrate, $\\ce{ClONO2}$.',
					'Over Antarctica, the winter air drops below about −78 °C and thin <b>ice clouds</b> form. On the ice surface, HCl and $\\ce{ClONO2}$ react to make $\\ce{Cl2}$. When the Sun returns in spring, light splits it into radicals all at once, and the ozone falls fast.'
				],
				callout: {
					kind: 'concept',
					text: 'The ozone hole is not what drives global warming. It lets in more ultraviolet, not more heat. (CFCs do trap heat as greenhouse gases, but that is a separate effect.)'
				},
				changes: [
					'− the loop, card and strip',
					'+ the reactions that lock chlorine away',
					'+ an ice cloud and the spring Sun'
				],
				metrics: { o3: 'up to about 100,000', cl: 'none', dh: '−392 kJ/mol' },
				scene: { entities: locked() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Ultraviolet high in the stratosphere splits CFCs and frees chlorine radicals, $\\ce{Cl^.}$.</li><li>$\\ce{Cl^. + O3 -> ClO^. + O2}$, then $\\ce{ClO^. + O -> Cl^. + O2}$: a radical in, a radical out.</li><li>Overall $\\ce{O3 + O -> 2O2}$. The chlorine cancels: it is a catalyst, not used up.</li><li>So one chlorine atom can destroy up to about 100,000 ozone molecules before it is locked away.</li><li>Chemistry used: alkanes and free-radical substitution; catalysts.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The Montreal Protocol of 1987 phased out CFCs worldwide. Chlorine in the stratosphere is now slowly falling, and the ozone over Antarctica is expected to recover to its 1980 level around 2066.'
				},
				changes: ['− the ice cloud and card', '+ the loop', '+ recap card'],
				metrics: { o3: 'up to about 100,000', cl: 'none', dh: '−392 kJ/mol' },
				scene: {
					entities: {
						...loop(190, 225, 0.8),
						rules: panel(400, 60, 370, RULES, { title: 'One chlorine atom', size: 17, lineH: 42 })
					}
				}
			}
		]
	}
};

export default study;
