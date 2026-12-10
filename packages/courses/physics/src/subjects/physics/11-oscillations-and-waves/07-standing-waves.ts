import type { Entity } from '@dfs/engine';
import {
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
 * Storyboard: curriculum/11-oscillations-and-waves/07-standing-waves.md
 * No physics kit yet: the string and the travelling waves are `plot`s on a
 * Frame (0–0.60 m across, 1000 scene units per metre), the nut and bridge are
 * dark rects, node dots are counters. A pipe is two wall segments (plus a
 * thick cap for a closed end) with the air's swing drawn as two plots inside.
 * Persistent ids: nut, bridge, str, str2, snap1–3, nd0–nd5, ruler, rt*, rl*,
 * and per pipe the prefixes p, q, r (wa, wb, cap, air, air2, Note).
 *
 * String: L = 0.60 m, v = 264 m/s, λn = 2L/n, fn = 220n Hz.
 * Pipe: L = 0.50 m, sound 343 m/s. Open: 343, 686, 1029 Hz. Closed at one
 * end: λ1 = 4L = 2.00 m, 171.5, 514.5, 857.5 Hz.
 */

type Entities = Record<string, Entity>;

const L = 0.6; // m
const V = 264; // m/s on the string
const LP = 0.5; // pipe, m
const VS = 343; // sound in air, m/s

const num = (v: number, dp = 2) => v.toFixed(dp);
const hz = (f: number) => `${Number(f.toFixed(1))} Hz`;
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th'];

// ── The string ──────────────────────────────────────────────────────────────
/** A string frame centred on y = cy, 50 units per unit of swing. */
const strFrame = (cy: number, x = 100, w = 600): Frame => ({
	x,
	y: cy - 60,
	w,
	h: 120,
	xmin: 0,
	xmax: L,
	ymin: -1.2,
	ymax: 1.2
});
const S1 = strFrame(180);

/** Standing wave with n loops at phase ωt (radians): sin(nπx/L) cos ωt. */
const mode = (n: number, ph: number) => (x: number) =>
	Math.sin((n * Math.PI * x) / L) * Math.cos(ph);

function pegs(F: Frame): Entities {
	const cy = sy(F, 0);
	return {
		nut: rect(F.x - 8, cy - 20, 8, 40, { tone: 'ink', fill: 0.85, width: 2 }),
		bridge: rect(F.x + F.w, cy - 20, 8, 40, { tone: 'ink', fill: 0.85, width: 2 })
	};
}

/** Both outer curves of an n-loop pattern (the "blur" of a vibrating string). */
const loops = (F: Frame, n: number, alpha = 1): Entities => ({
	str: plot(F, sample(F, mode(n, 0), 200), { tone: 'accent', width: 3.5, alpha }),
	str2: plot(F, sample(F, mode(n, Math.PI), 200), { tone: 'accent', width: 3.5, alpha })
});

const flat = (F: Frame): Entities => ({
	str: plot(
		F,
		sample(F, () => 0, 20),
		{ tone: 'accent', width: 3.5 }
	)
});

/** Node dots for n loops: n + 1 of them, at x = kL/n. */
function nodes(F: Frame, n: number): Entities {
	const out: Entities = {};
	for (let k = 0; k <= n; k++)
		out[`nd${k}`] = counter(sx(F, (k * L) / n), sy(F, 0), { r: 6, tone: 'ink' });
	return out;
}

function ruler(y: number): Entities {
	const out: Entities = {
		ruler: segment(100, y, 700, y, { width: 2, tone: 'muted' })
	};
	for (const v of [0, 0.2, 0.4, 0.6]) {
		const k = Math.round(v * 10);
		out[`rt${k}`] = segment(sx(S1, v), y - 6, sx(S1, v), y + 6, { width: 2, tone: 'muted' });
		out[`rl${k}`] = text(sx(S1, v), y + 22, v === 0 ? '0' : `${v.toFixed(2)} m`, {
			size: 14,
			tone: 'muted'
		});
	}
	return out;
}

// ── Step 2: two travelling waves ────────────────────────────────────────────
const LAM3 = (2 * L) / 3; // 0.40 m
const kk = (2 * Math.PI) / LAM3;
const TOP: Frame = { x: 100, y: 60, w: 600, h: 80, xmin: 0, xmax: L, ymin: -0.8, ymax: 0.8 };
const S2 = strFrame(260);

function timeWord(k: number) {
	const when =
		k === 0 ? 'time: 0 of a period' : k === 8 ? 'time: 1 whole period' : `time: ${k}/8 of a period`;
	if (k === 2 || k === 6) return `${when}: the string is flat`;
	if (k === 4) return `${when}: upside down`;
	return when;
}

function twoWaves(k: number) {
	const ph = (2 * Math.PI * k) / 8;
	return {
		scene: {
			entities: {
				labR: text(230, 38, 'wave going right →', { size: 16, tone: 'blue' }),
				labL: text(570, 38, '← wave going left', { size: 16, tone: 'teal' }),
				wR: plot(
					TOP,
					sample(TOP, (x) => 0.5 * Math.sin(kk * x - ph), 200),
					{
						tone: 'blue',
						width: 2.5
					}
				),
				wL: plot(
					TOP,
					sample(TOP, (x) => 0.5 * Math.sin(kk * x + ph), 200),
					{
						tone: 'teal',
						width: 2.5
					}
				),
				labS: text(400, 178, 'added together: the string', { size: 15, tone: 'accent' }),
				...pegs(S2),
				str: plot(S2, sample(S2, mode(3, ph), 200), { tone: 'accent', width: 3.5 }),
				...nodes(S2, 3),
				clock: text(400, 375, timeWord(k), { size: 19 })
			}
		},
		metrics: { n: '?', lam: '?', f: '?' }
	};
}

// ── Step 3: the envelope ────────────────────────────────────────────────────
const S3: Frame = { ...strFrame(145), h: 130, y: 80, ymin: -1.3, ymax: 1.3 };

function envelope(): Entities {
	const out: Entities = {
		...pegs(S3),
		str: plot(S3, sample(S3, mode(3, 0), 200), { tone: 'accent', width: 3.5 }),
		str2: plot(S3, sample(S3, mode(3, Math.PI), 200), { tone: 'accent', width: 3.5, alpha: 0.5 }),
		...nodes(S3, 3)
	};
	for (let i = 1; i <= 3; i++)
		out[`snap${i}`] = plot(S3, sample(S3, mode(3, (i * Math.PI) / 4), 200), {
			tone: 'accent',
			width: 2,
			alpha: 0.35
		});
	for (let k = 0; k <= 3; k++)
		out[`nL${k}`] = text(sx(S3, k * 0.2), 178, 'N', { size: 16, tone: 'ink' });
	for (let k = 0; k < 3; k++)
		out[`aL${k}`] = text(sx(S3, 0.1 + k * 0.2), 64, 'A', { size: 16, tone: 'accent' });
	out.half = segment(sx(S3, 0.2) + 4, 216, sx(S3, 0.4) - 4, 216, {
		arrow: 'both',
		width: 2,
		tone: 'result'
	});
	out.halfL = text(400, 238, '$\\lambda/2 = 0.20$ m', { size: 16, tone: 'result' });
	return out;
}

// ── Step 4: the fundamental ─────────────────────────────────────────────────
function fundamental(revealed: boolean): Entities {
	const out: Entities = {
		...pegs(S1),
		...(revealed ? loops(S1, 1) : flat(S1)),
		...ruler(290),
		rule: text(400, 50, 'Both ends are fixed: both must be nodes.', { size: 19 }),
		ask: revealed
			? text(400, 360, '$\\lambda = 2L = 1.20$ m, $f = 264 \\div 1.20 = 220$ Hz', {
					size: 20,
					tone: 'result'
				})
			: text(400, 360, 'Longest wavelength that fits: ?', { size: 20, tone: 'unknown' })
	};
	if (revealed) {
		out.nL0 = text(72, 180, 'N', { size: 16 });
		out.nL1 = text(728, 180, 'N', { size: 16 });
		out.aL0 = text(400, 258, 'A', { size: 16, tone: 'accent' });
		out.half = segment(104, 98, 696, 98, {
			arrow: 'both',
			width: 2,
			tone: 'result',
			label: '$L = \\lambda/2$'
		});
	}
	return out;
}

// ── Step 5: harmonics ───────────────────────────────────────────────────────
const stringMetrics = (n: number) => ({
	n: n === 1 ? '1st (fundamental)' : ORD[n]!,
	lam: `${num((2 * L) / n)} m`,
	f: hz((n * V) / (2 * L))
});

function harmonics(n: number) {
	const lam = (2 * L) / n;
	return {
		scene: {
			entities: {
				...pegs(S1),
				...loops(S1, n),
				...nodes(S1, n),
				...ruler(290),
				rule: text(400, 50, '$n$ loops: $\\lambda = \\frac{2L}{n}$', { size: 20 }),
				lamT: text(400, 355, `$\\lambda = 2 \\times 0.60 \\div ${n} = ${num(lam)}$ m`, {
					size: 19
				}),
				fT: text(400, 398, `$f = 264 \\div ${num(lam)} = ${Number((V / lam).toFixed(1))}$ Hz`, {
					size: 19,
					tone: 'result'
				})
			}
		},
		metrics: stringMetrics(n)
	};
}

// ── Pipes ───────────────────────────────────────────────────────────────────
interface PipeOpts {
	x: number;
	w: number;
	top: number;
	h: number;
	closed?: boolean;
	/** Harmonic number, or 0 for no pattern drawn. */
	m: number;
}

/** Air's swing along a pipe: cos for open–open, sin from a closed left end. */
const airShape = (closed: boolean, m: number) => (x: number) =>
	closed ? Math.sin((m * Math.PI * x) / (2 * LP)) : Math.cos((m * Math.PI * x) / LP);

function pipe(id: string, o: PipeOpts): Entities {
	const F: Frame = {
		x: o.x,
		y: o.top + 6,
		w: o.w,
		h: o.h - 12,
		xmin: 0,
		xmax: LP,
		ymin: -1.1,
		ymax: 1.1
	};
	const out: Entities = {
		[`${id}wa`]: segment(o.x, o.top, o.x + o.w, o.top, { width: 3 }),
		[`${id}wb`]: segment(o.x, o.top + o.h, o.x + o.w, o.top + o.h, { width: 3 }),
		[`${id}mid`]: segment(o.x, o.top + o.h / 2, o.x + o.w, o.top + o.h / 2, {
			width: 1,
			dashed: true,
			tone: 'muted'
		})
	};
	if (o.closed) out[`${id}cap`] = segment(o.x, o.top, o.x, o.top + o.h, { width: 7 });
	if (o.m > 0) {
		const fn = airShape(!!o.closed, o.m);
		out[`${id}air`] = plot(F, sample(F, fn, 160), { tone: 'blue', width: 2.5 });
		out[`${id}air2`] = plot(
			F,
			sample(F, (x) => -fn(x), 160),
			{ tone: 'blue', width: 2.5 }
		);
	}
	return out;
}

// Step 6: one big open pipe.
function openPipe(): Entities {
	return {
		...pipe('p', { x: 150, w: 500, top: 170, h: 80, m: 1 }),
		pL: text(112, 210, 'open', { size: 16, tone: 'muted' }),
		pR: text(688, 210, 'open', { size: 16, tone: 'muted' }),
		aL0: text(150, 148, 'A', { size: 16, tone: 'blue' }),
		nL0: text(400, 148, 'N', { size: 16 }),
		aL1: text(650, 148, 'A', { size: 16, tone: 'blue' }),
		half: segment(154, 100, 646, 100, {
			arrow: 'both',
			width: 2,
			tone: 'result',
			label: '$L = 0.50$ m $= \\lambda/2$'
		}),
		lamT: text(400, 305, '$\\lambda = 2L = 1.00$ m', { size: 20 }),
		fT: text(400, 350, '$f = 343 \\div 1.00 = 343$ Hz', { size: 20, tone: 'result' })
	};
}

// Step 7: open pipe above, closed pipe below.
function closePipe(revealed: boolean): Entities {
	const out: Entities = {
		...pipe('p', { x: 160, w: 400, top: 70, h: 60, m: 1 }),
		pL: text(122, 100, 'open', { size: 16, tone: 'muted' }),
		pR: text(598, 100, 'open', { size: 16, tone: 'muted' }),
		pNote: text(700, 100, '343 Hz', { size: 20, tone: 'result' }),
		...pipe('q', { x: 160, w: 400, top: 230, h: 60, closed: true, m: revealed ? 1 : 0 }),
		qL: text(112, 260, 'closed', { size: 16, tone: 'muted' }),
		qR: text(598, 260, 'open', { size: 16, tone: 'muted' }),
		qNote: revealed
			? text(700, 260, '171.5 Hz', { size: 20, tone: 'result' })
			: text(700, 260, 'lowest note: ?', { size: 18, tone: 'unknown' })
	};
	if (revealed) {
		out.nL0 = text(160, 212, 'N', { size: 16 });
		out.aL0 = text(560, 212, 'A', { size: 16, tone: 'blue' });
		out.half = segment(164, 318, 556, 318, { arrow: 'both', width: 2, tone: 'result' });
		out.halfL = text(360, 342, '$L = \\lambda/4$', { size: 16, tone: 'result' });
		out.res = text(400, 395, '$\\lambda = 4L = 2.00$ m, $f = 343 \\div 2.00 = 171.5$ Hz', {
			size: 19,
			tone: 'result'
		});
	}
	return out;
}

// Step 8: three patterns of one pipe.
type PipeKind = 'open' | 'closed';
const PIPES: Record<PipeKind, { ms: number[]; lams: string; fs: string; line: string }> = {
	open: {
		ms: [1, 2, 3],
		lams: '1.00, 0.50, 0.33 m',
		fs: '343, 686, 1029 Hz',
		line: 'open: every whole number × 343 Hz'
	},
	closed: {
		ms: [1, 3, 5],
		lams: '2.00, 0.67, 0.40 m',
		fs: '171.5, 514.5, 857.5 Hz',
		line: 'closed: only odd numbers × 171.5 Hz'
	}
};

function threePipes(kind: PipeKind) {
	const closed = kind === 'closed';
	const { ms, lams, fs, line } = PIPES[kind];
	const out: Entities = {};
	ms.forEach((m, i) => {
		const id = ['p', 'q', 'r'][i]!;
		const top = 60 + i * 115;
		Object.assign(out, pipe(id, { x: 160, w: 400, top, h: 56, closed, m }));
		const f = closed ? (m * VS) / (4 * LP) : (m * VS) / (2 * LP);
		out[`${id}H`] = text(110, top + 28, ORD[m]!, { size: 18 });
		out[`${id}Note`] = text(670, top + 28, hz(f), { size: 20, tone: 'result' });
	});
	out.line = text(400, 405, line, { size: 19 });
	return {
		scene: { entities: out },
		metrics: { n: ms.map((m) => ORD[m]).join(', '), lam: lams, f: fs }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
const S9 = strFrame(225, 60, 320);

const lesson: LessonInput = {
	id: 'standing-waves',
	title: 'Standing waves: strings and pipes',
	summary:
		'Pluck a guitar string and it plays one clear note, never a muddle of every note. Two waves running opposite ways lock into a pattern that stands still, and only a few patterns fit.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['superposition', 'pitch-loudness-echo'],
	metrics: [
		{ key: 'n', label: 'Harmonic' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'f', label: 'Frequency' }
	],
	goals: [
		{
			text: 'See that two equal waves running opposite ways add up to a standing wave with nodes and antinodes',
			step: 2
		},
		{
			text: 'Show from $y = 2A\\sin kx\\cos\\omega t$ that nodes are half a wavelength apart',
			step: 3
		},
		{ text: 'Find the harmonics of a string fixed at both ends: $f_n = n\\frac{v}{2L}$', step: 5 },
		{
			text: 'Find the notes of a pipe open at both ends and of a pipe closed at one end',
			step: 8
		}
	],
	steps: [
		{
			short: 'A guitar string',
			chapter: 'problem',
			title: 'Why does a string play only certain notes?',
			body: [
				'A guitar string is 60 cm long and fixed at both ends. Pluck it gently or hard, near the middle or near the end: it always plays the same note, <b>220 Hz</b>.',
				'A wave on the string could, it seems, have any frequency. So why does this string choose 220 Hz? And why can it also play 440 Hz and 660 Hz, but nothing in between?'
			],
			callout: {
				kind: 'concept',
				text: 'Waves run along this string at 264 m/s. That speed is set by how tight the string is and how heavy each metre of it is.'
			},
			changes: ['+ string between nut and bridge', '+ ruler', '+ the question'],
			metrics: { n: '?', lam: '?', f: '?' },
			scene: {
				entities: {
					top: text(400, 50, '60 cm, plucked: always 220 Hz', { size: 20 }),
					...pegs(S1),
					...loops(S1, 1, 0.45),
					...ruler(290),
					q: text(400, 355, 'Why this note, and not any other?', { size: 20 }),
					qT: text(400, 400, '$f = \\ ?$', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two waves meet',
			chapter: 'explore',
			title: 'Two waves running opposite ways',
			body: [
				'A pluck sends waves both ways along the string. They bounce off the fixed ends and run back, so there are always <b>two waves going opposite ways</b>. As you saw with superposition, where they overlap the string’s displacement is their sum.',
				'Drag time forward. The two waves slide past each other, but their sum doesn’t travel. Some points <b>never move</b>: these are <b>nodes</b>. Halfway between, the string swings the most: these are <b>antinodes</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'This is a <b>standing wave</b>. The pattern stands still, but the string doesn’t: each bit swings up and down, and energy still runs both ways inside it.'
			},
			changes: [
				'− the question',
				'+ the two travelling waves',
				'~ the string is now their sum',
				'+ time slider'
			],
			metrics: twoWaves(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'Time (eighths of a period)', min: 0, max: 8, step: 1, value: 0 }
				]
			},
			scene: twoWaves(0).scene,
			live: (v) => twoWaves(Number(v.k))
		},
		{
			short: 'Where the nodes are',
			chapter: 'derive',
			title: 'Why the nodes stay still',
			body: [
				'Add the two travelling waves with the identity $\\sin P + \\sin Q = 2\\sin\\frac{P+Q}{2}\\cos\\frac{P-Q}{2}$. The sum is $y = 2A\\sin kx\\,\\cos\\omega t$.',
				'Read it in two parts. $2A\\sin kx$ is the <b>size of the swing</b> at each place $x$: it doesn’t change with time. $\\cos\\omega t$ makes every point swing up and down together, in step.',
				'Where $\\sin kx = 0$, the swing is always zero: a node. That happens every half wavelength. So <b>nodes are $\\lambda/2$ apart</b>, with antinodes halfway between.'
			],
			callout: {
				kind: 'insight',
				text: 'Here $\\lambda = 0.40$ m, so the nodes are 0.20 m apart. Three loops fill the 0.60 m string, and $f = v/\\lambda = 264 \\div 0.40 = 660$ Hz.'
			},
			changes: [
				'− the two travelling waves',
				'+ the string at five moments, inside its envelope',
				'+ node and antinode labels',
				'+ the working'
			],
			metrics: { n: '?', lam: '0.40 m', f: '660 Hz' },
			scene: {
				entities: {
					...envelope(),
					work: panel(
						100,
						262,
						600,
						[
							'$A\\sin(kx - \\omega t) + A\\sin(kx + \\omega t) = 2A\\sin kx\\,\\cos\\omega t$',
							'Nodes: $\\sin kx = 0$, so $kx = 0, \\pi, 2\\pi, \\dots$',
							'$x = 0, \\lambda/2, \\lambda, \\dots$ (since $k = 2\\pi/\\lambda$)'
						],
						{ title: 'Add the two waves', size: 16, lineH: 32 }
					)
				}
			}
		},
		{
			short: 'The longest wave',
			chapter: 'predict',
			title: 'What is the lowest note?',
			body: [
				'The ends of the string are tied down, so they can’t move. Whatever standing wave forms, <b>both ends must be nodes</b>.',
				'What is the longest wavelength that can stand on this 0.60 m string?'
			],
			revealBody: [
				'The fewest nodes you can have is two, one at each end, with one loop between them. Nodes are half a wavelength apart, so the string holds <b>half a wave</b>: $L = \\lambda/2$.',
				'So $\\lambda = 2L = 1.20$ m and $f = v/\\lambda = 264 \\div 1.20 = 220$ Hz. That is the note you heard. It is called the <b>fundamental</b>, or first harmonic.'
			],
			changes: [
				'− panel and envelope',
				'+ the “both ends are nodes” rule',
				'~ (after you answer) + the one-loop pattern'
			],
			metrics: { n: '?', lam: '?', f: '?' },
			predict: {
				question: 'The longest wavelength on the 0.60 m string is…',
				choices: [
					{
						text: '0.60 m: one whole wave fits on the string',
						hint: 'Draw one whole wave between two nodes: there is a third node in the middle. Can you fit a longer wave with only the two end nodes?'
					},
					{ text: '1.20 m: half a wave fits on the string', correct: true },
					{
						text: 'any length at all: it depends on the pluck',
						hint: 'Most wavelengths would need the string to move at a fixed end. Which ones put a node at both ends?'
					},
					{
						text: '0.30 m: a quarter of the string',
						hint: 'That wave fits, but it isn’t the longest. Try fewer loops.'
					}
				]
			},
			scene: { entities: fundamental(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: fundamental(true) }, metrics: stringMetrics(1) } : {}
		},
		{
			short: 'More loops',
			chapter: 'explore',
			title: 'Harmonics: 1, 2, 3… loops',
			body: [
				'The string can also hold 2, 3, 4… loops, as long as there is a node at each end. With $n$ loops, $L = n\\frac{\\lambda}{2}$, so $\\lambda = \\frac{2L}{n}$.',
				'Then $f = \\frac{v}{\\lambda} = n\\frac{v}{2L}$. Every allowed note is a <b>whole-number multiple of the fundamental</b>: 220, 440, 660, 880 Hz… These are the <b>harmonics</b>. Notes in between can’t stand on the string, so they die away.'
			],
			callout: {
				kind: 'warn',
				text: 'The 220 Hz wave on the string is 1.20 m long, but the sound it makes in the air is not. The air is pushed 220 times a second, so the frequency carries over. Sound moves at 343 m/s, so in air $\\lambda = 343 \\div 220 = 1.56$ m.'
			},
			changes: ['− the question', '+ harmonic slider', '+ wavelength and frequency working'],
			metrics: harmonics(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number of loops', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: harmonics(1).scene,
			live: (v) => harmonics(Number(v.n))
		},
		{
			short: 'Air in a pipe',
			chapter: 'insight',
			title: 'A standing wave of air',
			body: [
				'Blow across a bansuri and the air inside it vibrates. Sound waves run up and down the pipe, reflect at the ends, and make a standing wave of <b>air moving back and forth</b> along the pipe.',
				'At an open end the air is free to move, so an open end is an <b>antinode</b>. The simplest pattern has an antinode at each end and a node in the middle: half a wave again. For a 0.50 m pipe, $\\lambda = 1.00$ m and $f = 343$ Hz.'
			],
			callout: {
				kind: 'concept',
				text: 'The curves show how far the air moves along the pipe, drawn sideways so you can see them. Sound is a longitudinal wave: the air really moves along the pipe. We also ignore a small “end correction” at each open end.'
			},
			changes: ['− string and ruler', '+ pipe open at both ends', '+ the air’s standing wave'],
			metrics: { n: '1st (fundamental)', lam: '1.00 m', f: '343 Hz' },
			scene: { entities: openPipe() }
		},
		{
			short: 'Close one end',
			chapter: 'predict',
			title: 'Block one end of the pipe',
			body: [
				'Now block one end of the same 0.50 m pipe with your finger. At the closed end the air is pressed against the wall and <b>can’t move</b>. What happens to the lowest note?'
			],
			revealBody: [
				'The closed end must be a node and the open end an antinode. From a node to the next antinode is only <b>a quarter of a wave</b>, so $L = \\lambda/4$.',
				'So $\\lambda = 4L = 2.00$ m and $f = 343 \\div 2.00 = 171.5$ Hz: half the frequency, <b>an octave lower</b>. Blowing across a bottle uses this: it is a pipe closed at one end.'
			],
			changes: [
				'~ open pipe moves up',
				'+ closed pipe of the same length',
				'~ (after you answer) + its pattern and note'
			],
			metrics: { n: '1st (fundamental)', lam: '?', f: '?' },
			predict: {
				question: 'With one end closed, the lowest note is…',
				choices: [
					{
						text: 'higher, 686 Hz: there is less room for the air to move',
						hint: 'The air still fills the whole pipe. Where must the nodes and antinodes be now?'
					},
					{
						text: 'the same, 343 Hz: the pipe is the same length',
						hint: 'The ends have changed: one is now a node. How much of a wave fits between a node and an antinode?'
					},
					{ text: 'lower, 171.5 Hz: only a quarter wave fits', correct: true },
					{
						text: 'no note: a closed pipe can’t sound',
						hint: 'Air can still swing in and out at the open end, so a standing wave can form.'
					}
				]
			},
			scene: { entities: closePipe(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: closePipe(true) },
							metrics: { n: '1st (fundamental)', lam: '2.00 m', f: '171.5 Hz' }
						}
					: {}
		},
		{
			short: 'Open or closed',
			chapter: 'explore',
			title: 'Which harmonics each pipe plays',
			body: [
				'Switch between the pipes. An open pipe, like a string, can hold 1, 2, 3… half-waves, so it plays <b>every harmonic</b>: 343, 686, 1029 Hz…',
				'A closed pipe needs a node at one end and an antinode at the other. That only works with 1, 3, 5… quarter-waves, so it plays <b>only the odd harmonics</b>: 171.5, 514.5, 857.5 Hz. That is one reason a clarinet sounds so different from a flute.'
			],
			callout: {
				kind: 'tip',
				text: 'A real note mixes the fundamental with some of its harmonics. The mix gives each instrument its own sound, called its timbre or quality, even when they play the same note.'
			},
			changes: ['− the predict', '+ three patterns for each pipe', '+ open / closed switch'],
			metrics: threePipes('open').metrics,
			interact: {
				kind: 'toggle',
				key: 'pipe',
				label: 'Pipe',
				value: 'open',
				options: [
					{ value: 'open', label: 'Open both ends' },
					{ value: 'closed', label: 'Closed at one end' }
				]
			},
			scene: threePipes('open').scene,
			live: (v) => threePipes(String(v.pipe) === 'closed' ? 'closed' : 'open')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Two equal waves running opposite ways make a <b>standing wave</b>: $y = 2A\\sin kx\\cos\\omega t$.</li><li><b>Nodes</b> never move; antinodes swing most. Nodes are $\\lambda/2$ apart.</li><li>A string fixed at both ends: nodes at the ends, $\\lambda = 2L/n$, $f_n = n\\frac{v}{2L}$.</li><li>A pipe open at both ends: antinodes at the ends, every harmonic, $f_n = n\\frac{v}{2L}$.</li><li>A pipe closed at one end: $\\lambda_1 = 4L$, an octave lower, odd harmonics only.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two notes that are almost the same make the sound swell and fade. Beats.'
			},
			changes: ['− pipes', '+ string', '+ recap card'],
			metrics: stringMetrics(3),
			scene: {
				entities: {
					...pegs(S9),
					...loops(S9, 3),
					...nodes(S9, 3),
					rules: panel(
						420,
						80,
						350,
						[
							'$y = 2A\\sin kx\\cos\\omega t$',
							'Nodes $\\lambda/2$ apart',
							'String: $f_n = n\\frac{v}{2L}$',
							'Open pipe: $f_n = n\\frac{v}{2L}$',
							'Closed pipe: $f_n = n\\frac{v}{4L}$, $n$ odd'
						],
						{ title: 'Rules', size: 16, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A pipe closed at one end has a lowest note of 100 Hz. Which of these notes can it <b>not</b> play?',
			choices: [
				{ text: '300 Hz' },
				{ text: '200 Hz', correct: true },
				{ text: '500 Hz' },
				{ text: '700 Hz' }
			],
			explain:
				'A closed pipe holds 1, 3, 5… quarter-waves, so it plays only the odd harmonics: 100, 300, 500, 700 Hz.'
		},
		{
			kind: 'number',
			question:
				'A string 0.5 m long is fixed at both ends. Waves travel along it at 300 m/s. What is its fundamental frequency?',
			answer: 300,
			unit: 'Hz',
			explain:
				'Half a wave fits: $\\lambda = 2L = 1.0$ m, so $f = v / \\lambda = 300 \\div 1.0 = 300$ Hz.'
		}
	]
};

export default lesson;
