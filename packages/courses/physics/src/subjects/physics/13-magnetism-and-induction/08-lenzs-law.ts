import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/08-lenzs-law.md
 * No physics kit yet: bar magnets are two rects (N red, S blue) whose ids follow
 * the poles, a ring seen side-on is a polygon ellipse, the ring's face seen from
 * the magnet is a circle with a pole letter and an arc arrow (anticlockwise = N),
 * the field into the screen is a faint box of "×" marks as in
 * magnetic-force-on-charges, and the pipe is two wall segments.
 *
 * Sliding rod (B = 0.50 T, L = 0.20 m, R = 0.50 Ω): 2.0 m/s → 0.20 V, 0.40 A,
 * 0.040 N, 0.080 W both ways; 4.0 m/s → 0.40 V, 0.80 A, 0.080 N, 0.32 W.
 */

type Entities = Record<string, Entity>;

const B = 0.5;
const L = 0.2;
const R = 0.5;
const emfOf = (v: number) => B * L * v;
const currentOf = (v: number) => emfOf(v) / R;
const dragOf = (v: number) => B * currentOf(v) * L;

// ── pieces ──────────────────────────────────────────────────────────────────

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

const poleTone = (p: string): Tone => (p === 'N' ? 'error' : 'blue');

/** Horizontal bar magnet, left end at x, top at y; `nRight` puts N on the right. */
function magnetH(x: number, y: number, nRight: boolean): Entities {
	const [lp, rp] = nRight ? ['S', 'N'] : ['N', 'S'];
	const half = (p: string, hx: number): Entities => ({
		[`mag${p}`]: rect(hx, y, 80, 40, { tone: poleTone(p), fill: 0.6, width: 2 }),
		[`mag${p}T`]: text(hx + 40, y + 20, p, { size: 20 })
	});
	return { ...half(lp, x), ...half(rp, x + 80) };
}

/** Upright bar magnet centred at (cx, cy), N at the bottom. */
function magnetV(pre: string, cx: number, cy: number, w: number, h: number): Entities {
	return {
		[`${pre}S`]: rect(cx - w / 2, cy - h, w, h, { tone: 'blue', fill: 0.6, width: 2 }),
		[`${pre}ST`]: text(cx, cy - h / 2, 'S', { size: Math.min(20, h * 0.6) }),
		[`${pre}N`]: rect(cx - w / 2, cy, w, h, { tone: 'error', fill: 0.6, width: 2 }),
		[`${pre}NT`]: text(cx, cy + h / 2, 'N', { size: Math.min(20, h * 0.6) })
	};
}

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, lab?: string) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width: 3, ...(lab ? { label: lab } : {}) });

/** True if (x, y) is within `m` of the segment from (ax, ay) to (bx, by). */
function nearSeg(x: number, y: number, ax: number, ay: number, bx: number, by: number, m: number) {
	const dx = bx - ax;
	const dy = by - ay;
	const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
	return Math.hypot(x - ax - t * dx, y - ay - t * dy) < m;
}

/** The field into the screen: a faint box with "×" marks every 60 units, kept clear where `clear` says. */
function fieldIn(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	clear: (x: number, y: number) => boolean,
	o: { label?: string; alpha?: number } = {}
): Entities {
	const out: Entities = {
		box: rect(x0, y0, x1 - x0, y1 - y0, { tone: 'blue', fill: 0.06 })
	};
	if (o.label) out.boxL = text((x0 + x1) / 2, y0 - 16, o.label, { size: 16, tone: 'blue' });
	for (let i = 0; x0 + 30 + i * 60 < x1 - 10; i++)
		for (let j = 0; y0 + 30 + j * 60 < y1 - 10; j++) {
			const x = x0 + 30 + i * 60;
			const y = y0 + 30 + j * 60;
			if (!clear(x, y))
				out[`x${i}_${j}`] = text(x, y, '×', { size: 20, tone: 'muted', alpha: o.alpha ?? 1 });
		}
	return out;
}

/** Arc arrow round (cx, cy): anticlockwise or clockwise. */
const turnArrow = (cx: number, cy: number, r: number, anti: boolean, tone: Tone) =>
	anti
		? arc(cx, cy, r, 120, 420, { arrow: true, tone })
		: arc(cx, cy, r, 60, -240, { arrow: true, tone });

// ── step 1: magnet down a pipe ──────────────────────────────────────────────
function dropScene(): Entities {
	return {
		...magnetV('am', 140, 100, 30, 26),
		airFall: segment(140, 136, 140, 392, { dashed: true, tone: 'muted', width: 2 }),
		airL: text(140, 420, 'in air', { size: 16 }),
		wallL: segment(305, 70, 305, 400, { tone: 'accent', width: 4 }),
		wallR: segment(355, 70, 355, 400, { tone: 'accent', width: 4 }),
		...magnetV('mag', 330, 100, 30, 26),
		pipeL: text(330, 420, 'copper pipe', { size: 16 }),
		ground: segment(60, 405, 420, 405, { tone: 'muted', width: 2 }),
		n0: text(470, 120, 'drop: 1.0 m', { size: 18, anchor: 'start' }),
		n1: text(470, 170, 'in air: 0.45 s', { size: 18, anchor: 'start' }),
		n2: text(470, 220, 'down a copper pipe: ? s', { size: 18, anchor: 'start', tone: 'unknown' }),
		n3: text(470, 290, 'copper is not magnetic:', { size: 16, anchor: 'start', tone: 'muted' }),
		n4: text(470, 316, 'a magnet won’t stick to it', { size: 16, anchor: 'start', tone: 'muted' })
	};
}

// ── steps 2–3: a magnet and a ring ──────────────────────────────────────────
type Move = 'Nin' | 'Nout' | 'Sin' | 'Sout';
const RING = { x: 430, y: 220 };
const FACE = { x: 650, y: 210 };

function ringScene(move: Move | 'guess', revealed: boolean): Entities {
	const pole = move === 'guess' ? 'N' : move[0]!;
	const inward = move === 'guess' || move.endsWith('in');
	const x = move === 'guess' ? 120 : inward ? 160 : 90;
	// Push in: same pole faces it. Pull out: the opposite pole.
	const face = inward ? pole : pole === 'N' ? 'S' : 'N';
	const show = move !== 'guess' || revealed;
	const out: Entities = {
		...magnetH(x, 200, pole === 'N'),
		moveL: text(
			x + 80,
			145,
			move === 'guess' ? 'pushed towards the ring' : inward ? 'pushed in' : 'pulled out',
			{
				size: 16,
				tone: 'teal'
			}
		),
		move: inward
			? segment(x + 40, 175, x + 120, 175, { arrow: 'end', width: 4, tone: 'teal' })
			: segment(x + 120, 175, x + 40, 175, { arrow: 'end', width: 4, tone: 'teal' }),
		ring: polygon(ellipse(RING.x, RING.y, 14, 70), { tone: 'accent', width: 3, fill: 0 }),
		ringL: text(RING.x, 316, 'copper ring', { size: 16 }),
		faceT1: text(FACE.x, 92, 'the ring’s face,', { size: 15, tone: 'muted' }),
		faceT2: text(FACE.x, 114, 'seen from the magnet', { size: 15, tone: 'muted' }),
		face: circle(FACE.x, FACE.y, 52, { tone: 'accent' })
	};
	if (!show) {
		out.faceP = text(FACE.x, FACE.y, '?', { size: 30, tone: 'unknown' });
		return out;
	}
	out.faceP = text(FACE.x, FACE.y, face, { size: 30, tone: poleTone(face), bold: true });
	out.turn = turnArrow(FACE.x, FACE.y, 72, face === 'N', poleTone(face));
	out.push = inward
		? arrow(x + 120, 268, x + 40, 268, 'error')
		: arrow(x + 40, 268, x + 120, 268, 'error');
	out.pushL = text(x + 80, 296, inward ? 'pushes it back' : 'pulls it back', {
		size: 16,
		tone: 'error'
	});
	const verb =
		face === pole
			? `${face} meets ${pole}: the magnet is pushed back.`
			: `${face} meets ${pole}: the magnet is pulled back.`;
	out.say = text(400, 395, `Near face: ${face}. ${verb}`, { size: 17 });
	return out;
}

// ── step 4: a loop in a changing field ──────────────────────────────────────
type Change = 'grow' | 'steady' | 'shrink';
const LOOP = { x0: 130, y0: 130, x1: 330, y1: 330, cx: 230, cy: 230 };

function loopScene(k: Change): Entities {
	const clear = (x: number, y: number) => {
		const onEdge =
			nearSeg(x, y, LOOP.x0, LOOP.y0, LOOP.x1, LOOP.y0, 22) ||
			nearSeg(x, y, LOOP.x1, LOOP.y0, LOOP.x1, LOOP.y1, 22) ||
			nearSeg(x, y, LOOP.x1, LOOP.y1, LOOP.x0, LOOP.y1, 22) ||
			nearSeg(x, y, LOOP.x0, LOOP.y1, LOOP.x0, LOOP.y0, 22);
		const d = Math.hypot(x - LOOP.cx, y - LOOP.cy);
		return onEdge || d < 80;
	};
	const words: Record<Change, [string, string, string]> = {
		grow: ['growing', 'out of the screen', 'anticlockwise'],
		steady: ['steady', 'none needed', 'no current'],
		shrink: ['shrinking', 'into the screen', 'clockwise']
	};
	const [flux, own, cur] = words[k];
	const out: Entities = {
		...fieldIn(40, 60, 420, 400, clear, {
			label: `B into the screen: ${flux}`,
			alpha: k === 'grow' ? 1 : k === 'steady' ? 0.6 : 0.25
		}),
		loop: rect(LOOP.x0, LOOP.y0, LOOP.x1 - LOOP.x0, LOOP.y1 - LOOP.y0, {
			tone: 'accent',
			width: 4,
			fill: 0
		}),
		work: panel(
			450,
			120,
			320,
			[`Flux into the screen: ${flux}`, `Loop’s field: ${own}`, `Current: ${cur}`],
			{ title: 'Three questions', highlight: 2, size: 17 }
		)
	};
	if (k === 'steady') {
		out.none = text(LOOP.cx, LOOP.cy, 'no current', { size: 16, tone: 'muted' });
		return out;
	}
	out.turn = turnArrow(LOOP.cx, LOOP.cy, 60, k === 'grow', 'accent');
	out.own = circle(LOOP.cx, LOOP.cy, 16, { tone: 'teal' });
	if (k === 'grow') out.ownDot = counter(LOOP.cx, LOOP.cy, { r: 4, tone: 'teal' });
	else {
		out.ownA = segment(LOOP.cx - 10, LOOP.cy - 10, LOOP.cx + 10, LOOP.cy + 10, {
			tone: 'teal',
			width: 2.5
		});
		out.ownB = segment(LOOP.cx - 10, LOOP.cy + 10, LOOP.cx + 10, LOOP.cy - 10, {
			tone: 'teal',
			width: 2.5
		});
	}
	return out;
}

// ── steps 5–6: a rod sliding on rails ───────────────────────────────────────
const ROD_X = 300;
const V_UNIT = 30; // scene units per m/s
const F_UNIT = 750; // scene units per newton

const fmt = (x: number, dp: number) => x.toFixed(dp);

function railScene(v: number, fLen: number, fLab: string): Entities {
	const vEnd = ROD_X + 12 + v * V_UNIT;
	const fEnd = ROD_X - 8 - fLen;
	const clear = (x: number, y: number) =>
		nearSeg(x, y, 60, 120, 420, 120, 24) ||
		nearSeg(x, y, 60, 300, 420, 300, 24) ||
		nearSeg(x, y, 90, 120, 90, 300, 56) ||
		nearSeg(x, y, 40, 120, 40, 300, 24) ||
		nearSeg(x, y, ROD_X, 100, ROD_X, 320, 24) ||
		nearSeg(x, y, ROD_X, 150, vEnd + 10, 150, 30) ||
		nearSeg(x, y, fEnd - 10, 255, ROD_X, 270, 30) ||
		nearSeg(x, y, 120, 150, 230, 150, 26) ||
		nearSeg(x, y, 120, 270, 230, 270, 26);
	const zig = [80, 120, 80, 160];
	for (let i = 0; i < 7; i++) zig.push(i % 2 === 0 ? 92 : 68, 166 + i * 12);
	zig.push(80, 250, 80, 300);
	return {
		...fieldIn(40, 60, 440, 400, clear, { label: 'B = 0.50 T, into the screen' }),
		railT: segment(80, 120, 420, 120, { tone: 'accent', width: 4 }),
		railB: segment(80, 300, 420, 300, { tone: 'accent', width: 4 }),
		res: polygon(zig, { open: true, width: 2.5 }),
		resL: text(112, 210, '$R$', { size: 18 }),
		dimL: segment(52, 300, 52, 120, { arrow: 'both', width: 2, tone: 'muted', label: '$L$' }),
		rod: segment(ROD_X, 106, ROD_X, 314, { width: 7 }),
		vArr: arrow(ROD_X + 12, 165, vEnd, 165, 'teal', '$v$'),
		fArr: arrow(ROD_X - 8, 255, fEnd, 255, 'error', fLab),
		iTop: arrow(230, 138, 130, 138, 'blue', '$I$'),
		iBot: arrow(130, 282, 230, 282, 'blue', '$I$')
	};
}

function rodScene(): Entities {
	const v = 2;
	return {
		...railScene(v, dragOf(v) * F_UNIT, '$F$'),
		g1: text(615, 62, 'B = 0.50 T, L = 0.20 m', { size: 16 }),
		g2: text(615, 88, 'R = 0.50 Ω, v = 2.0 m/s', { size: 16 }),
		work: panel(
			455,
			115,
			320,
			[
				`$\\varepsilon = BLv = ${fmt(emfOf(v), 2)}$ V`,
				`$I = \\varepsilon / R = ${fmt(currentOf(v), 2)}$ A`,
				`$F = BIL = ${fmt(dragOf(v), 3)}$ N, backwards`,
				`You put in $Fv = ${fmt(dragOf(v) * v, 3)}$ W`,
				`Heat out: $I^2R = ${fmt(currentOf(v) ** 2 * R, 3)}$ W`
			],
			{ title: 'Follow the energy', highlight: 4, size: 17 }
		)
	};
}

function fasterScene(revealed: boolean) {
	const v = 4;
	const F = dragOf(v);
	return {
		scene: {
			entities: {
				...railScene(v, (revealed ? F : dragOf(2)) * F_UNIT, '$F$'),
				g1: text(615, 62, 'B = 0.50 T, L = 0.20 m', { size: 16 }),
				g2: text(615, 88, 'R = 0.50 Ω, v = 4.0 m/s', { size: 16 }),
				work: panel(
					455,
					115,
					320,
					revealed
						? [
								`$\\varepsilon = BLv = ${fmt(emfOf(v), 2)}$ V`,
								`$I = \\varepsilon / R = ${fmt(currentOf(v), 2)}$ A`,
								'$F = 0.50 \\times 0.80 \\times 0.20$',
								`$F = ${fmt(F, 3)}$ N`
							]
						: [
								`$\\varepsilon = BLv = ${fmt(emfOf(v), 2)}$ V`,
								`$I = \\varepsilon / R = ${fmt(currentOf(v), 2)}$ A`,
								'$F = BIL = ?$'
							],
					{ title: 'Find F', highlight: revealed ? 3 : 2, size: 17 }
				)
			}
		},
		metrics: {
			pipe: '?',
			emf: `${fmt(emfOf(v), 2)} V`,
			I: `${fmt(currentOf(v), 2)} A`,
			F: revealed ? `${fmt(F, 3)} N` : '?'
		}
	};
}

// ── steps 7 and 9: eddy currents in the pipe ────────────────────────────────
function pipeScene(cx: number, half: number, notes: boolean): Entities {
	const rx = half - 6;
	const out: Entities = {
		wallL: segment(cx - half, 40, cx - half, 410, { tone: 'accent', width: 3, alpha: 0.5 }),
		wallR: segment(cx + half, 40, cx + half, 410, { tone: 'accent', width: 3, alpha: 0.5 }),
		...magnetV('mag', cx, 225, 36, 35),
		ringA: polygon(ellipse(cx, 90, rx, 14), { tone: 'accent', width: 3, fill: 0 }),
		ringB: polygon(ellipse(cx, 360, rx, 14), { tone: 'accent', width: 3, fill: 0 }),
		curA: arrow(cx + 16, 118, cx - 16, 118, 'blue'),
		curB: arrow(cx - 16, 388, cx + 16, 388, 'blue'),
		drag: arrow(cx, 186, cx, 130, 'error'),
		dragL: text(cx + 12, 156, 'drag', { size: 15, tone: 'error', anchor: 'start' }),
		wt: arrow(cx, 264, cx, 320, 'muted'),
		wtL: text(cx + 12, 294, 'weight', { size: 14, tone: 'muted', anchor: 'start' })
	};
	if (notes) {
		out.nA = text(cx - half - 20, 90, 'ring above: pulls it up', { size: 16, anchor: 'end' });
		out.nB = text(cx - half - 20, 360, 'ring below: pushes it up', { size: 16, anchor: 'end' });
		out.r1 = text(cx + half + 25, 180, 'drag = weight', { size: 17, anchor: 'start' });
		out.r2 = text(cx + half + 25, 215, 'steady speed ≈ 0.2 m/s', { size: 17, anchor: 'start' });
		out.r3 = text(cx + half + 25, 250, '1.0 m in about 5 s', {
			size: 17,
			anchor: 'start',
			tone: 'result'
		});
	}
	return out;
}

// ── step 8: solid or slotted plate ──────────────────────────────────────────
type Plate = 'solid' | 'slotted';
const G8: Frame = { x: 390, y: 70, w: 370, h: 250, xmin: 0, xmax: 5, ymin: -30, ymax: 30 };
const swing = (tau: number) => (t: number) => 30 * Math.exp(-t / tau) * Math.cos(2 * Math.PI * t);

function plateScene(k: Plate): Entities {
	const solid = k === 'solid';
	const comb = [120, 230, 240, 230, 240, 310];
	for (const c of [216, 192, 168, 144]) comb.push(c + 4, 310, c + 4, 248, c - 4, 248, c - 4, 310);
	comb.push(120, 310);
	return {
		pivot: counter(180, 50, { r: 6, tone: 'ink' }),
		rod: segment(180, 56, 180, 230, { width: 3 }),
		...(solid
			? { plate: rect(120, 230, 120, 80, { tone: 'accent', fill: 0.5, width: 2 }) }
			: { comb: polygon(comb, { tone: 'accent', fill: 0.5, width: 2 }) }),
		pole: rect(110, 335, 140, 26, { tone: 'error', fill: 0.5, width: 2 }),
		poleL: text(180, 388, 'magnet', { size: 16 }),
		ax: axes(G8, { xstep: 1, ystep: 15, ylabel: 'swing angle (°)' }),
		other: plot(G8, sample(G8, swing(solid ? 6 : 0.6), 240), {
			tone: 'muted',
			dashed: true,
			width: 2
		}),
		curve: plot(G8, sample(G8, swing(solid ? 0.6 : 6), 240), { tone: 'result', width: 3.5 }),
		tl: text(G8.x + G8.w / 2, 352, 'time (s)', { size: 15 }),
		say: text(
			G8.x + G8.w / 2,
			395,
			solid ? 'solid: stops in about 2 swings' : 'slotted: keeps swinging',
			{
				size: 18,
				tone: 'result'
			}
		)
	};
}

// ── metrics ─────────────────────────────────────────────────────────────────
const M_EMPTY = { pipe: '?', emf: '—', I: '—', F: '—' };
const M_ROD = {
	pipe: '?',
	emf: `${fmt(emfOf(2), 2)} V`,
	I: `${fmt(currentOf(2), 2)} A`,
	F: `${fmt(dragOf(2), 3)} N`
};
const M_DONE = { ...M_ROD, pipe: 'about 5 s' };

const MOVES: Move[] = ['Nin', 'Nout', 'Sin', 'Sout'];
const asMove = (v: unknown): Move =>
	MOVES.includes(String(v) as Move) ? (String(v) as Move) : 'Nin';
const asChange = (v: unknown): Change =>
	String(v) === 'steady' ? 'steady' : String(v) === 'shrink' ? 'shrink' : 'grow';

const lesson: LessonInput = {
	id: 'lenzs-law',
	title: 'Lenz’s law and eddy currents',
	summary:
		'Drop a magnet down a copper pipe and it drifts down like a feather, though copper is not magnetic. Find out which way induced currents flow, and why they always fight back.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['faradays-law', 'conservation-of-energy'],
	metrics: [
		{ key: 'pipe', label: 'Pipe drop' },
		{ key: 'emf', label: 'Rod EMF' },
		{ key: 'I', label: 'Current' },
		{ key: 'F', label: 'Drag' }
	],
	goals: [
		{ text: 'Find the direction of an induced current with Lenz’s law', step: 4 },
		{
			text: 'Explain Lenz’s law as conservation of energy, and check it with a sliding rod',
			step: 5
		},
		{ text: 'Explain eddy currents and how they brake, heat and waste energy', step: 8 }
	],
	steps: [
		{
			short: 'Magnet down a pipe',
			chapter: 'problem',
			title: 'Why does the magnet fall so slowly?',
			body: [
				'Drop a strong magnet from 1.0 m and it hits the floor in 0.45 s. Now drop it down a copper pipe 1.0 m long. It drifts down and comes out after about <b>5 seconds</b>.',
				'Copper is not magnetic: a magnet won’t stick to it. Nothing touches the magnet as it falls. <b>So what is holding it up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You saw in Faraday’s law that a changing flux through a loop makes an EMF. The pipe is a stack of copper rings, and the falling magnet changes the flux through every one.'
			},
			changes: ['+ magnet falling in air', '+ magnet in a copper pipe', '+ the question'],
			metrics: M_EMPTY,
			scene: { entities: dropScene() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Push the magnet at a ring',
			body: [
				'Push the N end of a magnet towards a copper ring. The flux through the ring grows, so a current flows round it, and a current loop is a magnet with two faces.',
				'What does the face nearest the magnet become?'
			],
			revealBody: [
				'The near face becomes an <b>N pole</b>. N faces N, so the ring <b>pushes the magnet back</b>. You have to push harder to move the magnet in.'
			],
			changes: [
				'− pipe',
				'+ magnet and ring',
				'~ (after you answer) the near face is N, and it pushes back'
			],
			metrics: M_EMPTY,
			predict: {
				question: 'As the N end comes closer, the ring’s near face becomes…',
				choices: [
					{
						text: 'an S pole, pulling the magnet in faster',
						hint: 'Then the magnet would speed up, the current would grow, the pull would grow… energy from nothing. That never happens.'
					},
					{ text: 'an N pole, pushing the magnet back', correct: true },
					{
						text: 'no pole: a copper ring can’t be a magnet',
						hint: 'Copper isn’t magnetic, but a current in it is. A current loop has an N face and an S face.'
					},
					{
						text: 'N or S, depending on how fast you push',
						hint: 'Speed changes how big the current is, not which way it flows.'
					}
				]
			},
			scene: { entities: ringScene('guess', false) },
			live: ({ revealed }) => ({ scene: { entities: ringScene('guess', revealed === true) } })
		},
		{
			short: 'In and out',
			chapter: 'explore',
			title: 'Four ways to move the magnet',
			body: [
				'Try all four moves. Push a pole in, and the ring makes the <b>same</b> pole to push it away. Pull a pole out, and the ring makes the <b>opposite</b> pole to hold it back.',
				'Every time, the ring fights the motion. This is <b>Lenz’s law</b>: an induced current always flows so as to oppose the change that makes it.'
			],
			callout: {
				kind: 'tip',
				text: 'Looking at a face of a current loop: anticlockwise current makes it an N pole, clockwise makes it an S pole.'
			},
			changes: [
				'+ toggle: N in, N out, S in, S out',
				'~ the ring’s face and the force on the magnet'
			],
			metrics: M_EMPTY,
			interact: {
				kind: 'toggle',
				key: 'move',
				label: 'Move',
				value: 'Nin',
				options: [
					{ value: 'Nin', label: 'N in' },
					{ value: 'Nout', label: 'N out' },
					{ value: 'Sin', label: 'S in' },
					{ value: 'Sout', label: 'S out' }
				]
			},
			scene: { entities: ringScene('Nin', true) },
			live: (v) => ({ scene: { entities: ringScene(asMove(v.move), true) } })
		},
		{
			short: 'Oppose the change',
			chapter: 'technique',
			title: 'Finding the direction from the flux',
			body: [
				'Without a magnet to look at, ask three questions. Is the flux through the loop growing or shrinking? The loop’s own field must <b>fight that change</b>. Then the right-hand grip rule gives the current: fingers curl with the current, thumb points along the field inside.',
				'Growing flux into the screen: the loop makes a field out of the screen, so the current is anticlockwise. Shrinking: the loop props the flux up with a field into the screen, so the current is clockwise.'
			],
			callout: {
				kind: 'warn',
				text: 'Lenz’s law opposes the <b>change</b>, not the field. When the field shrinks, the induced field points the same way as the magnet’s field, to keep it from falling.'
			},
			changes: [
				'− magnet and ring',
				'+ loop in a field into the screen',
				'+ toggle: growing, steady, shrinking'
			],
			metrics: M_EMPTY,
			interact: {
				kind: 'toggle',
				key: 'b',
				label: 'Field',
				value: 'grow',
				options: [
					{ value: 'grow', label: 'B growing' },
					{ value: 'steady', label: 'B steady' },
					{ value: 'shrink', label: 'B shrinking' }
				]
			},
			scene: { entities: loopScene('grow') },
			live: (v) => ({ scene: { entities: loopScene(asChange(v.b)) } })
		},
		{
			short: 'Why it must be so',
			chapter: 'derive',
			title: 'Lenz’s law is energy conservation',
			body: [
				'Slide the rod to the right. The loop’s area grows by $L \\times v$ every second, so its flux grows by $BLv$: that is the EMF, <b>$\\varepsilon = BLv$</b> = 0.50 T × 0.20 m × 2.0 m/s = 0.20 V. It drives 0.40 A round the circuit.',
				'The current in the rod feels the motor-effect force $F = BIL$ = 0.040 N, and it points <b>backwards</b>. To keep the rod moving you push with 0.040 N, putting in $Fv$ = 0.080 W. The resistor turns exactly 0.080 W into heat.',
				'If the force pointed forwards, the rod would speed up by itself and heat the resistor for free. Energy can’t come from nowhere, so the force must oppose the motion. That is why Faraday’s law has a <b>minus sign</b>: $\\varepsilon = -N\\,\\Delta\\Phi / \\Delta t$.'
			],
			callout: {
				kind: 'concept',
				text: 'Our model ignores friction and the resistance of the rails and rod. Friction makes you push a little harder, and the rails and rod share the heating with the resistor. Either way, the work you put in still all comes out as heat.'
			},
			changes: ['− loop', '+ rod sliding on rails', '+ the energy worked out'],
			metrics: M_ROD,
			scene: { entities: rodScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Push twice as fast',
			body: [
				'Now push the rod at 4.0 m/s. The EMF and the current both double. What force must you push with to keep it moving steadily?'
			],
			revealBody: [
				'$F = BIL = 0.50 \\times 0.80 \\times 0.20 = 0.080$ N. Twice the speed, twice the drag. Your power is now $0.080 \\times 4.0 = 0.32$ W, four times as much, and the resistor heats four times as fast: $0.80^2 \\times 0.50 = 0.32$ W.'
			],
			changes: ['~ rod speed doubles', '~ (after you answer) the drag doubles'],
			metrics: fasterScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Force, in newtons',
				answer: 0.08,
				tolerance: 0.002,
				hints: [
					{
						values: [0.04],
						text: 'That is the force at 2.0 m/s. The current has doubled to 0.80 A.'
					},
					{
						values: [0.16],
						text: 'The force grows with the current, not the current squared: $F = BIL$.'
					},
					{ values: [0.32], text: 'That is the power in watts. Force is $BIL$.' }
				],
				otherHint: 'Multiply B × I × L: 0.50 × 0.80 × 0.20.'
			},
			scene: fasterScene(false).scene,
			live: ({ revealed }) => fasterScene(revealed === true)
		},
		{
			short: 'Back to the pipe',
			chapter: 'insight',
			title: 'Eddy currents hold the magnet up',
			body: [
				'Below the falling magnet, the flux through the pipe grows, so the copper there pushes it up, like the ring in step 2. Above it, the flux shrinks, so the copper there pulls it back up. Both fight the fall.',
				'These swirls of current in a solid piece of metal are <b>eddy currents</b>. The faster the magnet falls, the bigger they are, until the drag equals its weight. Then it falls at a steady 0.2 m/s or so, and takes <b>about 5 s</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The magnet’s lost gravitational energy is not lost: it heats the pipe, a tiny bit, through the eddy currents.'
			},
			changes: ['− rod and rails', '+ pipe with two rings', '+ drag and weight'],
			metrics: M_DONE,
			scene: { entities: pipeScene(400, 70, true) }
		},
		{
			short: 'Solid or slotted',
			chapter: 'explore',
			title: 'Brakes, cookers and wasted heat',
			body: [
				'A copper plate swings through a magnet’s field. Solid, it stops within about two swings: big eddy currents swirl round inside it and brake it. Cut slots in it and the swirls are broken up. It <b>keeps swinging</b>.',
				'Eddy-current brakes stop some trains and roller coasters smoothly, with nothing rubbing. An <b>induction cooktop</b> sets eddy currents swirling in the pan’s base, which heats it.'
			],
			callout: {
				kind: 'insight',
				text: 'Transformer cores are built from thin, insulated iron sheets for the same reason as the slots: to break up eddy currents, which would waste energy as heat.'
			},
			changes: ['− pipe', '+ swinging plate over a magnet', '+ toggle: solid or slotted'],
			metrics: M_DONE,
			interact: {
				kind: 'toggle',
				key: 'plate',
				label: 'Plate',
				value: 'solid',
				options: [
					{ value: 'solid', label: 'Solid plate' },
					{ value: 'slotted', label: 'Slotted plate' }
				]
			},
			scene: { entities: plateScene('solid') },
			live: (v) => ({
				scene: { entities: plateScene(String(v.plate) === 'slotted' ? 'slotted' : 'solid') }
			})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Lenz’s law:</b> an induced current flows so as to oppose the change that makes it.</li><li>Push a pole in: the same pole faces it. Pull it out: the opposite pole holds it back.</li><li>It opposes the change in flux, not the field itself.</li><li>It is energy conservation: you do work against the drag, and it comes out as heat. That is the minus sign in $\\varepsilon = -N\\,\\Delta\\Phi/\\Delta t$.</li><li>A sliding rod gives $\\varepsilon = BLv$. Eddy currents in solid metal brake, heat and waste energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a coil’s own changing current changes its own flux. Lenz’s law then makes the coil fight changes in its own current: inductance.'
			},
			changes: ['− pendulum', '+ recap card'],
			metrics: M_DONE,
			scene: {
				entities: {
					...pipeScene(180, 50, false),
					rules: panel(
						300,
						70,
						475,
						[
							'Induced current opposes the change',
							'Pole in: same pole. Pole out: opposite',
							'Opposes the change, not the field',
							'Energy: work in = heat out',
							'Rod: $\\varepsilon = BLv$; eddy currents brake and heat'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You pull the N pole of a magnet away from a copper ring. The ring’s face nearest the magnet becomes…',
			choices: [
				{ text: 'an N pole, pushing the magnet away' },
				{ text: 'an S pole, pulling back on the magnet', correct: true },
				{ text: 'no pole, as the ring is copper' },
				{ text: 'an N pole, pulling the magnet' }
			],
			explain:
				'The induced current opposes the change. The flux is falling, so the ring attracts the magnet to hold it back.'
		},
		{
			kind: 'choice',
			question:
				'A strong magnet is dropped down a vertical copper pipe and an identical plastic pipe. Down the copper pipe it falls…',
			choices: [
				{ text: 'faster' },
				{ text: 'at the same speed' },
				{ text: 'more slowly', correct: true },
				{ text: 'not at all' }
			],
			explain:
				'The falling magnet induces eddy currents in the copper that oppose its motion. Plastic does not conduct, so nothing slows it there.'
		},
		{
			kind: 'number',
			question:
				'A rod 0.50 m long slides at 3.0 m/s across a 0.40 T field, at right angles to it. The EMF across the rod is…',
			answer: 0.6,
			tolerance: 0.005,
			unit: 'V',
			explain: '$\\varepsilon = BLv = 0.40 \\times 0.50 \\times 3.0 = 0.60$ V.'
		}
	]
};

export default lesson;
