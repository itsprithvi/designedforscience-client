import type { Entity, Tone } from '@dfs/engine';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/04-buoyancy.md
 * No physics kit yet: the tank, spring balance, blocks, steel bowl and ship
 * are rects and polygons; the water's pushes and the forces are thick
 * `segment`s with arrow heads. Scale in the tank: 8 scene units per cm,
 * water surface at y 180, floor at y 420. The block keeps the id `blk` from
 * step 2 to the recap, so it slides between depths and floats up.
 *
 * Numbers: block 10 × 10 × 5 cm = 500 cm³, weight 12.7 N; fully under,
 * upthrust 1000 × 9.8 × 0.0005 = 4.9 N, balance 7.8 N. Bottom face b cm deep:
 * push up 0.98 b N, top push 0.98 (b − 5) N. Same-size blocks: cork 1.18 N,
 * pine 2.45 N, ice 4.51 N float 1.2, 2.5, 4.6 cm deep. Steel lump 1 kg =
 * 127 cm³ (1.24 N up). Ship 50,000 t on a 6000 m² waterline: river 8.33 m,
 * sea (1030 kg/m³) 8.09 m deep.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const RHO = 1000; // kg/m³, water
const W_STONE = 12.7; // N
const U_FULL = RHO * G * 0.0005; // 4.9 N

/** Trim to at most 2 decimals: 4.9000001 → "4.9". */
const n2 = (v: number) => String(Number(v.toFixed(2)));

/** A force arrow, its head at (x2, y2). */
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent', width = 4) =>
	segment(x1, y1, x2, y2, { width, arrow: 'end', tone });

// ── The tank: outline x 60–380, water from y 180, floor y 420 ───────────────
const SURF = 180;
const FLOOR = 420;
const PX = 8; // scene units per cm
const tank = (): Entities => ({
	water: rect(62, SURF, 316, FLOOR - SURF - 2, { tone: 'blue', fill: 0.22, width: 0 }),
	tank: polygon([60, 150, 60, FLOOR, 380, FLOOR, 380, 150], { open: true, width: 3 })
});

// ── Steps 1 and 6: the steel lump and bowl ──────────────────────────────────
function steel(after: boolean): Entities {
	const out: Entities = {
		...tank(),
		lump: rect(110, FLOOR - 42, 40, 40, { tone: 'ink', fill: 0.8 }),
		bowl: polygon([220, 155, 240, 205, 340, 205, 360, 155], { open: true, width: 5, tone: 'ink' })
	};
	if (!after) {
		out.lumpL = text(130, 120, 'lump: sinks', { size: 16 });
		out.bowlL = text(290, 120, 'bowl: floats', { size: 16 });
		out.up = arrow(290, 280, 290, 212, 'unknown');
		out.upL = text(290, 304, '?', { size: 30, tone: 'unknown' });
		out.tbl = table(
			420,
			150,
			[
				['', 'lump', 'bowl'],
				['mass', '1 kg', '1 kg'],
				['weight', '9.8 N', '9.8 N'],
				['in water', 'sinks', 'floats']
			],
			{ colW: [120, 110, 110], rowH: 44, header: true, size: 17 }
		);
		return out;
	}
	out.lumpL = text(162, 384, '127 cm³', { size: 16, tone: 'error', anchor: 'start' });
	out.lumpL2 = text(162, 406, 'at most 1.24 N up', { size: 15, tone: 'error', anchor: 'start' });
	out.bowlL = text(290, 104, 'bowl: 1000 cm³ under', { size: 16, tone: 'result' });
	out.bowlL2 = text(290, 128, '9.8 N up', { size: 15, tone: 'result' });
	out.up = arrow(290, 280, 290, 212, 'result');
	out.upL = text(290, 302, '9.8 N', { size: 18, tone: 'result' });
	out.work = panel(
		410,
		160,
		360,
		[
			'weight: 9.8 N',
			'lump: 127 cm³ → 1.24 N up: sinks',
			'bowl: pushes aside 1000 cm³',
			'→ 9.8 N up: floats'
		],
		{ title: '1 kg of steel', lineH: 36, size: 17, highlight: 3 }
	);
	return out;
}

// ── Steps 2–4: the spring balance and the stone block ───────────────────────
const CX = 220; // block and string
const BAL_Y = 30; // pointer at 0 N
const BAL_PX = 5; // scene units per newton on the balance

function balance(reading: number): Entities {
	const out: Entities = {
		balBody: rect(200, 22, 40, 90, { tone: 'muted', fill: 0.15, width: 2 }),
		balHook: segment(CX, 112, CX, 118, { width: 3 }),
		balPtr: segment(203, BAL_Y + BAL_PX * reading, 237, BAL_Y + BAL_PX * reading, {
			width: 3,
			tone: 'error'
		}),
		balRead: text(252, 52, `${n2(reading)} N`, { size: 24, tone: 'accent', anchor: 'start' }),
		balName: text(252, 84, 'spring balance', { size: 14, tone: 'muted', anchor: 'start' })
	};
	[0, 5, 10, 15].forEach((v) => {
		const y = BAL_Y + BAL_PX * v;
		out[`balT${v}`] = segment(200, y, 208, y, { width: 1.5 });
		out[`balN${v}`] = text(194, y, String(v), { size: 14, anchor: 'end', bold: false });
	});
	return out;
}

/** Bottom of the block when its bottom face is b cm deep (b < 0: above the water). */
const blockBottom = (b: number) => SURF + PX * b;

function stone(b: number, tone: Tone = 'muted', fill = 0.5): Entities {
	const bottom = blockBottom(b);
	return {
		blk: rect(CX - 40, bottom - 40, 80, 40, { tone, fill, width: 2 }),
		blkL: text(CX, bottom - 20, 'stone', { size: 14 })
	};
}

/** Upthrust in N with the bottom face b cm deep. */
const upthrust = (b: number) => RHO * G * (Math.min(Math.max(b, 0), 5) / 100) * 0.01;
const topPush = (b: number) => RHO * G * (Math.max(b - 5, 0) / 100) * 0.01;
const bottomPush = (b: number) => RHO * G * (Math.max(b, 0) / 100) * 0.01;

const ARROW_PX = 2.5; // scene units per newton for the water's pushes

function pushes(b: number): Entities {
	const bottom = blockBottom(b);
	const top = bottom - 40;
	const ft = topPush(b);
	const fb = bottomPush(b);
	const out: Entities = {};
	const ax = CX + 20;
	if (ft > 0) {
		out.pTop = arrow(ax, top - 1 - ARROW_PX * ft, ax, top - 1, 'blue', 3);
		out.pTopL = text(ax + 10, top - Math.max((ARROW_PX * ft) / 2, 10), `${n2(ft)} N`, {
			size: 15,
			tone: 'blue',
			anchor: 'start'
		});
	}
	if (fb > 0) {
		out.pBot = arrow(ax, bottom + 1 + ARROW_PX * fb, ax, bottom + 1, 'blue', 3);
		out.pBotL = text(ax + 10, bottom + Math.max((ARROW_PX * fb) / 2, 10), `${n2(fb)} N`, {
			size: 15,
			tone: 'blue',
			anchor: 'start'
		});
	}
	if (b >= 5) {
		const mid = bottom - 20;
		out.pLeft = arrow(152, mid, CX - 42, mid, 'blue', 2.5);
		out.pRight = arrow(288, mid, CX + 42, mid, 'blue', 2.5);
	}
	return out;
}

function hanging(b: number): Entities {
	const bottom = blockBottom(b);
	return {
		...tank(),
		...balance(W_STONE - upthrust(b)),
		str: segment(CX, 118, CX, bottom - 40, { width: 1.5 }),
		...stone(b)
	};
}

const bMetrics = (b: number) => ({
	W: `${W_STONE} N`,
	U: `${n2(upthrust(b))} N`,
	disp: `${Math.round(100 * Math.min(Math.max(b, 0), 5))} cm³`
});

function lower(b: number) {
	const ft = topPush(b);
	const fb = bottomPush(b);
	const u = upthrust(b);
	return {
		scene: {
			entities: {
				...hanging(b),
				...pushes(b),
				work: panel(
					410,
					130,
					360,
					[
						`bottom face: ${b} cm deep`,
						`push down on top: ${n2(ft)} N`,
						`push up on bottom: ${n2(fb)} N`,
						`upthrust $= ${n2(fb)} - ${n2(ft)} = ${n2(u)}$ N`,
						`balance: $${W_STONE} - ${n2(u)} = ${n2(W_STONE - u)}$ N`
					],
					{ title: 'Pushes from the water', lineH: 34, size: 17, highlight: 3 }
				)
			}
		},
		metrics: bMetrics(b)
	};
}

function archimedes(): Entities {
	const b = 15;
	const bottom = blockBottom(b);
	const top = bottom - 40;
	return {
		...hanging(b),
		...pushes(b),
		dBr: segment(100, SURF, 100, top, { width: 2, arrow: 'both', tone: 'muted' }),
		dL: text(88, (SURF + top) / 2, '$d$', { size: 18, anchor: 'end' }),
		hBr: segment(140, top, 140, bottom, { width: 2, arrow: 'both', tone: 'muted' }),
		hL: text(128, (top + bottom) / 2, '$h$', { size: 18, anchor: 'end' }),
		work: panel(
			410,
			130,
			360,
			[
				'$F_\\text{top} = \\rho g d A$',
				'$F_\\text{bottom} = \\rho g (d + h) A$',
				'$U = \\rho g h A = \\rho g V$',
				'$= 1000 \\times 9.8 \\times 0.0005 = 4.9$ N'
			],
			{ title: 'Why the bottom wins', lineH: 38, size: 17, highlight: 2 }
		),
		ghost: rect(430, 356, 80, 40, { tone: 'blue', fill: 0.25, dashed: true, width: 2 }),
		ghostL: text(524, 366, 'the water it pushes aside:', { size: 15, anchor: 'start' }),
		ghostL2: text(524, 388, '500 cm³, 0.5 kg, 4.9 N', { size: 15, anchor: 'start', tone: 'blue' })
	};
}

// ── Step 5: blocks of the same size, floating or sinking ────────────────────
interface Material {
	key: string;
	name: string;
	rho: number; // kg/m³
	tone: Tone;
	fill: number;
}
const MATERIALS: Material[] = [
	{ key: 'cork', name: 'cork', rho: 240, tone: 'accent', fill: 0.25 },
	{ key: 'pine', name: 'pine', rho: 500, tone: 'accent', fill: 0.6 },
	{ key: 'ice', name: 'ice', rho: 920, tone: 'teal', fill: 0.35 },
	{ key: 'stone', name: 'stone', rho: 2600, tone: 'muted', fill: 0.5 }
];

const FBD = { x: 560, y: 240 }; // centre of the small block in the force diagram
const FORCE_PX = 10; // scene units per newton in the force diagram

function floatScene(key: string) {
	const m = MATERIALS.find((x) => x.key === key) ?? MATERIALS[1]!;
	const sinks = m.rho > RHO;
	const W = m.key === 'stone' ? W_STONE : m.rho * 0.0005 * G;
	const U = sinks ? U_FULL : W;
	const underCm = sinks ? 5 : (5 * m.rho) / RHO;
	const bottom = sinks ? FLOOR - 2 : SURF + PX * underCm;
	const out: Entities = {
		...tank(),
		blk: rect(CX - 40, bottom - 40, 80, 40, { tone: m.tone, fill: m.fill, width: 2 }),
		blkL: text(CX, bottom - 20, m.name, { size: 14 }),
		fbdT: text(FBD.x, 120, 'forces on the block', { size: 16, tone: 'muted' }),
		fbdB: rect(FBD.x - 30, FBD.y - 15, 60, 30, { tone: m.tone, fill: m.fill, width: 2 }),
		fW: arrow(FBD.x, FBD.y + 15, FBD.x, FBD.y + 15 + FORCE_PX * W, 'accent'),
		fWL: text(FBD.x + 12, FBD.y + 15 + (FORCE_PX * W) / 2 + 6, `weight ${n2(W)} N`, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		}),
		fU: arrow(FBD.x - 12, FBD.y - 15, FBD.x - 12, FBD.y - 15 - FORCE_PX * U, 'result'),
		fUL: text(FBD.x - 22, FBD.y - 15 - (FORCE_PX * U) / 2 - 4, `upthrust ${n2(U)} N`, {
			size: 15,
			tone: 'result',
			anchor: 'end'
		}),
		read1: text(600, 400, `${m.name}: weight ${n2(W)} N, upthrust ${n2(U)} N`, { size: 15 }),
		read2: text(
			600,
			422,
			sinks
				? `sinks; the floor holds ${n2(W - U)} N`
				: `floats, ${n2(underCm)} cm under${m.key === 'pine' ? ' (half)' : ''}`,
			{ size: 15, tone: sinks ? 'error' : 'result' }
		)
	};
	if (sinks) {
		const floor = W - U;
		out.fN = arrow(FBD.x + 12, FBD.y - 15, FBD.x + 12, FBD.y - 15 - FORCE_PX * floor, 'muted');
		out.fNL = text(FBD.x + 22, FBD.y - 15 - (FORCE_PX * floor) / 2, `floor ${n2(floor)} N`, {
			size: 15,
			tone: 'muted',
			anchor: 'start'
		});
	}
	return {
		scene: { entities: out },
		metrics: {
			W: `${n2(W)} N`,
			U: `${n2(U)} N`,
			disp: `${Math.round(sinks ? 500 : 100 * underCm)} cm³`
		}
	};
}

// ── Step 7: a cargo ship from river to sea ──────────────────────────────────
const SHIP_T = 50000; // tonnes
const WATERLINE_AREA = 200 * 30; // m²
const SHIP_SURF = 280;
const SHIP_PX = 12; // scene units per metre
const MARK_PX = 250; // scene units per metre in the close-up
const markY = (m: number) => 380 - (m - 7.8) * MARK_PX;

function ship(water: string) {
	const sea = water === 'sea';
	const rho = sea ? 1030 : RHO;
	const vol = (SHIP_T * 1000) / rho; // m³
	const draft = vol / WATERLINE_AREA; // m
	const bottom = SHIP_SURF + SHIP_PX * draft;
	const top = bottom - 14 * SHIP_PX;
	const wl = markY(draft);
	const volText = Math.round(vol).toLocaleString('en-US').replace(',', '{,}');
	const out: Entities = {
		hull: rect(60, top, 360, 14 * SHIP_PX, { tone: 'muted', fill: 0.55, width: 2 }),
		cabin: rect(300, top - 40, 90, 40, { tone: 'muted', fill: 0.25, width: 2 }),
		sea: rect(30, SHIP_SURF, 420, 140, { tone: 'blue', fill: 0.22, width: 0 }),
		info: panel(
			40,
			30,
			400,
			[
				'must push aside 50,000 t of water',
				`${sea ? 'sea' : 'river'}: $${volText}\\ \\text{m}^3$ → ${draft.toFixed(2)} m deep`
			],
			{ title: 'Cargo ship, 50,000 t', lineH: 32, size: 17, highlight: 1 }
		),
		zoomT: text(630, 130, 'close-up of the depth marks', { size: 15, tone: 'muted' }),
		side: rect(520, 150, 220, 250, { tone: 'muted', fill: 0.15, width: 2 }),
		zoomW: rect(500, wl, 260, 400 - wl, { tone: 'blue', fill: 0.3, width: 0 }),
		zoomWL: segment(500, wl, 760, wl, { width: 2.5, tone: 'blue' }),
		zoomL: text(735, wl - 14, `${draft.toFixed(2)} m`, {
			size: 16,
			tone: 'blue',
			anchor: 'end'
		})
	};
	[7.8, 8.0, 8.2, 8.4, 8.6].forEach((m, i) => {
		const y = markY(m);
		out[`mk${i}`] = segment(520, y, 545, y, { width: 2.5 });
		out[`mkL${i}`] = text(552, y, `${m.toFixed(1)} m`, { size: 15, anchor: 'start', bold: false });
	});
	return {
		scene: { entities: out },
		metrics: {
			W: '4.9 × 10⁸ N',
			U: '4.9 × 10⁸ N',
			disp: `${Math.round(vol).toLocaleString('en-US')} m³`
		}
	};
}

// Floating pine block for the recap (same ids as step 5).
function recapScene(): Entities {
	const under = (5 * 500) / RHO;
	const bottom = SURF + PX * under;
	return {
		...tank(),
		blk: rect(CX - 40, bottom - 40, 80, 40, { tone: 'accent', fill: 0.6, width: 2 }),
		blkL: text(CX, bottom - 20, 'pine', { size: 14 }),
		rules: panel(
			410,
			110,
			360,
			[
				'Upthrust = weight lost in water',
				'Bottom deeper: pushed harder',
				'$U = \\rho g V$ = weight pushed aside',
				'Fully under: same at any depth',
				'Floats: pushes aside its own weight'
			],
			{ title: 'Rules', lineH: 38, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'buoyancy',
	title: 'Archimedes’ principle: why ships float',
	summary:
		'A lump of steel sinks, yet a 50,000-tonne steel ship floats. Find the push that holds it up, and the one rule that says how big it is.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['fluid-pressure'],
	metrics: [
		{ key: 'W', label: 'Weight' },
		{ key: 'U', label: 'Upthrust' },
		{ key: 'disp', label: 'Water pushed aside' }
	],
	goals: [
		{ text: 'Measure upthrust as the weight lost in water', step: 2 },
		{
			text: 'Explain upthrust as the difference between the pushes on the bottom and the top',
			step: 3
		},
		{ text: 'Use Archimedes’ principle: upthrust = weight of liquid pushed aside', step: 4 },
		{ text: 'Predict whether something floats, and how deep it sits', step: 5 },
		{ text: 'Explain why a steel ship floats and why it rises in sea water', step: 7 }
	],
	steps: [
		{
			short: 'Same steel',
			chapter: 'problem',
			title: 'Why does one sink and the other float?',
			body: [
				'Take 1 kg of steel as a solid lump and drop it into water. It sinks. Hammer the same 1 kg into a bowl and it floats.',
				'Same steel, same weight: 9.8 N. Something in the water holds the bowl up. <b>What is that push, and why isn’t it enough for the lump?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the density lesson you saw that a ship floats because it is mostly air inside. This lesson finds the force that actually holds it up.'
			},
			changes: ['+ tank of water', '+ a steel lump and a steel bowl', '+ the question'],
			metrics: { W: '9.8 N', U: '?', disp: '?' },
			scene: { entities: steel(false) }
		},
		{
			short: 'Weigh it in water',
			chapter: 'predict',
			title: 'What does the balance read under water?',
			body: [
				'A stone block hangs from a spring balance. In air the balance reads 12.7 N, the block’s weight. Now you lower it until it is completely under water. What will the balance read?'
			],
			revealBody: [
				'The balance reads <b>7.8 N</b>. The block’s weight hasn’t changed, but the water pushes it up with 12.7 − 7.8 = 4.9 N, so the balance only has to hold the rest.',
				'This upward push from a liquid (or a gas) is called <b>upthrust</b>, or the <b>buoyant force</b>. It is why a friend feels light when you lift them in a swimming pool.'
			],
			changes: [
				'− lump and bowl',
				'+ spring balance and stone block',
				'~ (after you answer) the block goes under; the reading drops to 7.8 N'
			],
			metrics: { W: `${W_STONE} N`, U: '?', disp: '?' },
			predict: {
				question: 'Under water, the balance will read…',
				choices: [
					{
						text: 'more than 12.7 N: the water presses down on it',
						hint: 'The water does press on the top, but it presses harder on the bottom. Which way does that leave the total?'
					},
					{
						text: 'still 12.7 N: its weight hasn’t changed',
						hint: 'Its weight is the same, but now something else helps the balance hold it up.'
					},
					{ text: 'less than 12.7 N', correct: true },
					{
						text: '0 N: things weigh nothing under water',
						hint: 'Think of lifting a big stone in a river. Easier, yes, but not weightless.'
					}
				]
			},
			scene: {
				entities: {
					...hanging(-2),
					down: segment(330, 140, 330, 240, {
						width: 3,
						arrow: 'end',
						dashed: true,
						tone: 'muted'
					}),
					downL: text(330, 124, 'lower it in', { size: 15, tone: 'muted' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: hanging(15) },
							metrics: { W: `${W_STONE} N`, U: `${n2(U_FULL)} N`, disp: '?' }
						}
					: {}
		},
		{
			short: 'Push from below',
			chapter: 'explore',
			title: 'The bottom is deeper, so it is pushed harder',
			body: [
				'From the last lesson, pressure in water grows with depth. The bottom of the block is always 5 cm deeper than the top, so the water <b>pushes up on the bottom harder than it pushes down on the top</b>. The pushes on the sides are equal and cancel.',
				'Lower the block. While it goes in, the upthrust grows. Once it is fully under, both pushes grow together, and their difference stays <b>4.9 N</b> at any depth.'
			],
			callout: {
				kind: 'tip',
				text: 'We leave out the air’s pressure. It adds the same amount to the top and the bottom, so it cancels in the difference.'
			},
			changes: ['+ arrows for the water’s pushes', '+ working panel', '+ depth slider'],
			metrics: lower(15).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'b', label: 'Depth of the bottom face (cm)', min: 0, max: 20, step: 1, value: 15 }
				]
			},
			scene: lower(15).scene,
			live: (v) => lower(Math.round(Number(v.b)))
		},
		{
			short: 'Weight of the water',
			chapter: 'derive',
			title: 'Archimedes’ principle',
			body: [
				'Pressure at depth $d$ is $\\rho g d$ (the last lesson’s $\\rho g h$, with the depth called $d$ here), where $\\rho$ (rho) is the liquid’s density, and push = pressure × area $A$. Take the top push from the bottom push and the $d$ cancels: $U = \\rho g h A$.',
				'But $h \\times A$ is the block’s volume $V$, and $\\rho V$ is the mass of water that would fill its space: 0.5 kg. So the upthrust is <b>the weight of the water the block pushes aside</b>. This is <b>Archimedes’ principle</b>, and it works for any shape.'
			],
			callout: {
				kind: 'warn',
				text: 'Upthrust depends on the volume pushed aside and the liquid’s density, not on what the object is made of. Blocks of cork, stone or gold of this size all get 4.9 N when fully under.'
			},
			changes: [
				'− slider',
				'+ $d$ and $h$ brackets',
				'~ panel: the general working',
				'+ the water it pushes aside'
			],
			metrics: bMetrics(15),
			scene: { entities: archimedes() }
		},
		{
			short: 'Float or sink',
			chapter: 'explore',
			title: 'It sinks until the upthrust matches its weight',
			body: [
				'Fully under water, any block this size gets at most 4.9 N of upthrust. If it weighs less than that, it rises, and pokes out until the water it pushes aside <b>weighs the same as the block</b>. Then the forces balance and it floats.',
				'The pine block weighs 2.45 N, so it floats with 250 cm³ under: half of it, because pine is half as dense as water. The stone weighs 12.7 N, more than 4.9 N, so it sinks and the floor holds up the other 7.8 N.'
			],
			changes: [
				'− balance, string, arrows and panel',
				'+ forces on the block',
				'+ material toggle'
			],
			metrics: floatScene('pine').metrics,
			interact: {
				kind: 'toggle',
				key: 'mat',
				label: 'Block',
				value: 'pine',
				options: [
					{ value: 'cork', label: 'Cork' },
					{ value: 'pine', label: 'Pine' },
					{ value: 'ice', label: 'Ice' },
					{ value: 'stone', label: 'Stone' }
				]
			},
			scene: floatScene('pine').scene,
			live: (v) => floatScene(String(v.mat))
		},
		{
			short: 'Back to the steel',
			chapter: 'insight',
			title: 'A bowl can push aside far more water',
			body: [
				'Steel is 7.9 times as dense as water, so the 1 kg lump is only 127 cm³. Even fully under, it pushes aside 127 cm³ of water, which weighs only 1.24 N. Too little: it sinks.',
				'The bowl weighs the same, but its shape takes up 2000 cm³. It settles until it has pushed aside 1000 cm³ of water, which weighs 9.8 N. That matches its weight, so it floats <b>half under</b>. A ship is a giant bowl: a 50,000-tonne ship floats once it has pushed aside 50,000 tonnes of water.'
			],
			changes: ['− the block and its forces', '+ the lump and the bowl', '+ their upthrusts'],
			metrics: { W: '9.8 N', U: '9.8 N', disp: '1000 cm³' },
			scene: { entities: steel(true) }
		},
		{
			short: 'River to sea',
			chapter: 'technique',
			title: 'Why a ship rises when it reaches the sea',
			body: [
				'A cargo ship of 50,000 tonnes sails from Kolkata down the river into the Bay of Bengal. Its hull is about 200 m long and 30 m wide. In river water (1000 kg/m³) it must push aside 50,000 m³, so it sits $50{,}000 \\div 6000 = 8.33$ m deep.',
				'Sea water is denser, 1030 kg/m³. Now 50,000,000 ÷ 1030 = 48,544 m³ is enough, so the ship sits 8.09 m deep: it <b>rises by about 24 cm</b>. Same ship, same upthrust, less volume.'
			],
			callout: {
				kind: 'tip',
				text: 'Ships carry load-line marks (Plimsoll lines) showing how deep they may safely sit in fresh water and in sea water.'
			},
			changes: ['− tank', '+ cargo ship and its depth marks', '+ river or sea toggle'],
			metrics: ship('river').metrics,
			interact: {
				kind: 'toggle',
				key: 'water',
				label: 'Water',
				value: 'river',
				options: [
					{ value: 'river', label: 'River water' },
					{ value: 'sea', label: 'Sea water' }
				]
			},
			scene: ship('river').scene,
			live: (v) => ship(String(v.water))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Upthrust</b> is the upward push of a liquid. It is the weight an object seems to lose: 12.7 − 7.8 = 4.9 N.</li><li>It comes from pressure: the bottom is deeper than the top, so it is pushed harder.</li><li><b>Archimedes’ principle:</b> upthrust = weight of the liquid pushed aside, $U = \\rho g V$.</li><li>Fully under, it doesn’t depend on depth or on what the object is made of.</li><li>A floating object sinks until the liquid it pushes aside weighs as much as it does. Ships are shaped to push aside a lot of water.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Pascal’s law. Squeeze a liquid in one place and the pressure spreads everywhere, which lets one hand lift a car.'
			},
			changes: ['− ship', '+ pine block in the tank', '+ recap card'],
			metrics: { W: '2.45 N', U: '2.45 N', disp: '250 cm³' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A cargo ship sails from the sea up into a fresh-water river. What happens?',
			choices: [
				{ text: 'It rises a little higher out of the water' },
				{ text: 'It sinks a little lower into the water', correct: true },
				{ text: 'It floats at exactly the same depth' },
				{ text: 'It sinks to the bottom' }
			],
			explain:
				'River water is less dense, so the ship must push aside a bigger volume of it to get the same upthrust (its own weight).'
		},
		{
			kind: 'number',
			question:
				'A metal block of volume 200 cm³ hangs completely under water. How big is the upthrust on it? (200 cm³ of water has a mass of 0.2 kg; $g = 9.8$ N/kg.)',
			answer: 1.96,
			tolerance: 0.01,
			unit: 'N',
			explain: 'Archimedes: upthrust = weight of water pushed aside $= 0.2 \\times 9.8 = 1.96$ N.'
		}
	]
};

export default lesson;
