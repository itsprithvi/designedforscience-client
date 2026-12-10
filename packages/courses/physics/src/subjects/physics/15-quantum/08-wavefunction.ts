import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/08-wavefunction.md
 * No physics kit: the double-slit apparatus is `rect`s (gun, barrier, screen)
 * and a dashed `segment`; the dots are small `counter`s from one seeded list
 * sampled from |ψ|² (so the pattern is the same every time); the glowing screen
 * is 60 thin `rect`s and the histogram 60 horizontal `rect` bars (one per
 * 0.1 mm). Phase arrows are `segment`s with an `angle` mark.
 *
 * Model (checked in python3): |ψ|² = C cos²(πx) e^(−x²/2.88), C = 0.665 per mm,
 * x in mm; centre strip 0.1 mm: P = 0.066 (660 of 10 000). Detector on:
 * |ψ|² = e^(−x²/2.88) / (1.2√(2π)) = 0.33 per mm at the centre.
 * One slit, one minute: 21.8 e^(−x²/2.88) hits (20 at 0.5 mm); both: 4 × that × cos².
 * Arrows: 40 + 40 cos Δφ.
 */

type Entities = Record<string, Entity>;

const C = 0.665; // normalisation, per mm
const ONE = 21.8; // one-slit hits a minute at the centre

const dens = (x: number) => C * Math.cos(Math.PI * x) ** 2 * Math.exp((-x * x) / 2.88);
const psiOf = (x: number) => Math.sqrt(C) * Math.cos(Math.PI * x) * Math.exp((-x * x) / 5.76);
const hump = (x: number) => Math.exp((-x * x) / 2.88);

/** Points of fn sampled across [a, b]. */
function sampleFn(fn: (x: number) => number, a = -3, b = 3, n = 240): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const x = a + ((b - a) * i) / n;
		pts.push(x, fn(x));
	}
	return pts;
}

// ── seeded landings ─────────────────────────────────────────────────────────
function rng(seed: number) {
	let s = seed >>> 0;
	return () => {
		s = (s + 0x6d2b79f5) >>> 0;
		let t = s;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** n landings (position mm, sideways jitter 0–1), sampled from shape (max 1). */
function landings(seed: number, n: number, shape: (x: number) => number) {
	const r = rng(seed);
	const out: { x: number; j: number }[] = [];
	while (out.length < n) {
		const x = -3 + 6 * r();
		if (r() < shape(x)) out.push({ x, j: r() });
	}
	return out;
}

const BANDS = landings(20260, 10000, (x) => Math.cos(Math.PI * x) ** 2 * hump(x));
const SMOOTH = landings(4242, 10000, hump);

/** Hits in each of the 60 strips (0.1 mm) from the first n landings. */
function bins(list: { x: number }[], n: number): number[] {
	const b = new Array<number>(60).fill(0);
	for (let i = 0; i < n; i++) {
		const k = Math.min(59, Math.max(0, Math.floor((list[i]!.x + 3) / 0.1)));
		b[k]!++;
	}
	return b;
}

// ── the apparatus ───────────────────────────────────────────────────────────
const SCR_X = 320;
const SCR_W = 25;
const yOf = (x: number) => 225 - 50 * x; // screen position (mm) → scene y

function apparatus(): Entities {
	return {
		gun: rect(30, 205, 50, 40, { tone: 'muted', fill: 0.8 }),
		gunL: text(55, 270, 'electron gun', { size: 15 }),
		beam: segment(82, 225, 178, 225, { dashed: true, tone: 'blue', width: 2 }),
		bar1: rect(180, 60, 10, 145, { tone: 'muted', fill: 0.7 }),
		bar2: rect(180, 215, 10, 20, { tone: 'muted', fill: 0.7 }),
		bar3: rect(180, 245, 10, 145, { tone: 'muted', fill: 0.7 }),
		barL: text(185, 40, 'two slits', { size: 15 }),
		screen: rect(SCR_X, 75, SCR_W, 300, { tone: 'ink', fill: 0, width: 2 }),
		scrL: text(332, 405, 'screen', { size: 15 }),
		top: text(308, 82, '3 mm', { size: 14, anchor: 'end', tone: 'muted' }),
		mid: text(308, 225, '0', { size: 14, anchor: 'end', tone: 'muted' }),
		bot: text(308, 368, '−3 mm', { size: 14, anchor: 'end', tone: 'muted' })
	};
}

function dots(n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const d = BANDS[i]!;
		out[`d${i}`] = counter(SCR_X + 5 + 15 * d.j, yOf(d.x), { r: 3, tone: 'blue' });
	}
	return out;
}

/** Glowing screen strips, darker where more landed. */
function glow(b: number[]): Entities {
	const out: Entities = {};
	const max = Math.max(...b, 1);
	b.forEach((c, i) => {
		if (c > 0)
			out[`g${i}`] = rect(SCR_X, 370 - 5 * i, SCR_W, 5, {
				tone: 'blue',
				fill: Math.min(1, c / max),
				width: 0
			});
	});
	return out;
}

/** Horizontal histogram beside the screen; `full` is the hits that fill 150 units. */
function histogram(b: number[], full: number): Entities {
	const out: Entities = {};
	b.forEach((c, i) => {
		const len = Math.min(190, (150 * c) / full);
		if (len > 0.5)
			out[`h${i}`] = rect(355, 370.5 - 5 * i, len, 4, { tone: 'accent', fill: 0.7, width: 0 });
	});
	return out;
}

function screenFill(n: number, list = BANDS): Entities {
	const b = bins(list, n);
	return {
		...(n <= 100 ? dots(n) : glow(b)),
		...(n >= 100 ? histogram(b, n * 0.0659) : {})
	};
}

const fmtN = (n: number) => (n >= 10000 ? '10 000' : String(n));

// ── step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...apparatus(),
		...dots(7),
		r1: text(660, 190, '7 electrons so far', { size: 17 }),
		r2: text(660, 240, '8th lands where?', { size: 18, tone: 'unknown' })
	};
}

// ── step 2: more and more ───────────────────────────────────────────────────
function more(n: number) {
	const note =
		n < 100 ? 'too few to see a pattern' : n < 1000 ? 'bands begin to show' : 'bands 1.0 mm apart';
	return {
		scene: {
			entities: {
				...apparatus(),
				...screenFill(n),
				r1: text(665, 190, `${fmtN(n)} ${n === 1 ? 'electron' : 'electrons'}`, { size: 18 }),
				r2: text(665, 235, note, { size: 16, tone: n >= 1000 ? 'result' : 'muted' })
			}
		},
		metrics: { N: fmtN(n), dens: '?', P: '?', hits: '?' }
	};
}

// ── step 3: ψ and |ψ|² ──────────────────────────────────────────────────────
const F3: Frame = { x: 80, y: 70, w: 440, h: 300, xmin: -3, xmax: 3, ymin: -1, ymax: 1 };
const F4: Frame = { x: 80, y: 70, w: 440, h: 300, xmin: -3, xmax: 3, ymin: 0, ymax: 0.8 };

const xLabel = () => text(300, 418, 'position on screen (mm)', { size: 15 });

function waveGraph(sq: boolean) {
	return {
		scene: {
			entities: {
				ax: axes(F3, { xstep: 1, ystep: 0.5 }),
				axX: xLabel(),
				curve: plot(F3, sampleFn(sq ? dens : psiOf), {
					tone: sq ? 'result' : 'accent',
					width: 3
				}),
				curveL: text(
					300,
					40,
					sq ? '$|\\psi|^2$: probability density' : '$\\psi$: the wavefunction',
					{
						size: 18,
						tone: sq ? 'result' : 'accent'
					}
				),
				read: panel(
					545,
					70,
					235,
					sq
						? ['never negative', 'zero at the dark bands', 'peak 0.66 per mm']
						: ['can be + or −', 'zero at the dark bands', 'peak 0.82 per $\\sqrt{\\text{mm}}$'],
					{ title: 'Reading the curve', size: 16 }
				)
			}
		},
		metrics: { N: '10 000', dens: '0.66 per mm', P: '?', hits: '?' }
	};
}

// ── step 4: area is chance ──────────────────────────────────────────────────
function strip(): Entities {
	const pts: number[] = [-0.05, 0];
	for (let i = 0; i <= 10; i++) {
		const x = -0.05 + 0.01 * i;
		pts.push(x, dens(x));
	}
	pts.push(0.05, 0);
	return {
		ax: axes(F4, { xstep: 1, ystep: 0.2 }),
		axX: xLabel(),
		axY: text(85, 40, '$|\\psi|^2$ (per mm)', { size: 15, anchor: 'start' }),
		curve: plot(F4, sampleFn(dens), { tone: 'result', width: 3 }),
		strip: polygon(pts, { frame: F4, tone: 'accent', fill: 0.8, width: 1 }),
		stripL: text(395, 100, 'strip 0.1 mm', { size: 15, tone: 'accent' }),
		stripA: segment(350, 108, 312, 150, { arrow: 'end', tone: 'accent', width: 2 }),
		work: panel(
			545,
			70,
			235,
			[
				'$P = |\\psi|^2\\,\\Delta x$',
				'$= 0.66 \\times 0.1$',
				'$= 0.066$',
				'of 10 000: about 660',
				'total area = 1'
			],
			{ title: 'Chance in the strip', size: 17, highlight: 2 }
		)
	};
}

// ── step 5: open both slits ─────────────────────────────────────────────────
const F5: Frame = { x: 80, y: 70, w: 440, h: 300, xmin: -3, xmax: 3, ymin: 0, ymax: 100 };

function bothSlits(revealed: boolean) {
	const e: Entities = {
		ax: axes(F5, { xstep: 1, ystep: 20 }),
		axX: xLabel(),
		axY: text(85, 40, 'hits a minute in a small strip', { size: 15, anchor: 'start' }),
		one: plot(
			F5,
			sampleFn((x) => ONE * hump(x)),
			{ tone: 'blue', dashed: true, width: 2.5 }
		),
		oneL: text(650, 335, 'dashed: one slit (A or B)', { size: 15, tone: 'blue' }),
		spot: point(F5, 0.5, revealed ? 0 : 20, { tone: revealed ? 'error' : 'ink', r: 6 }),
		spotL: text(revealed ? 330 : 350, revealed ? 345 : 300 - 20, revealed ? '0' : '20', {
			size: 16,
			tone: revealed ? 'error' : 'ink'
		}),
		r1: text(650, 150, 'slit A alone: 20 a minute', { size: 16 }),
		r2: text(650, 185, 'slit B alone: 20 a minute', { size: 16 }),
		r3: text(650, 240, revealed ? 'both open: 0 a minute' : 'both open: ?', {
			size: 17,
			tone: revealed ? 'error' : 'unknown'
		})
	};
	if (revealed) {
		e.added = plot(
			F5,
			sampleFn((x) => 2 * ONE * hump(x)),
			{ tone: 'muted', dashed: true, width: 2 }
		);
		e.addedL = text(650, 365, 'faint: if hits added', { size: 15, tone: 'muted' });
		e.both = plot(
			F5,
			sampleFn((x) => 4 * ONE * Math.cos(Math.PI * x) ** 2 * hump(x)),
			{ tone: 'result', width: 3 }
		);
		e.bothL = text(650, 290, 'both open: up to 87', { size: 16, tone: 'result' });
	}
	return {
		scene: { entities: e },
		metrics: { N: '1 minute of beam', dens: '—', P: '—', hits: revealed ? '0 a minute' : '?' }
	};
}

// ── step 6: adding arrows ───────────────────────────────────────────────────
const O = { x: 100, y: 250 };
const LEN = 112;

function arrows(deg: number) {
	const rad = (deg * Math.PI) / 180;
	const ax = O.x + LEN;
	const bx = ax + LEN * Math.cos(rad);
	const by = O.y - LEN * Math.sin(rad);
	const hits = 40 + 40 * Math.cos(rad);
	const hitsS = String(Math.round(hits));
	// label the sum on its outer side
	const mx = (O.x + bx) / 2;
	const my = (O.y + by) / 2;
	const sumLen = Math.hypot(bx - O.x, by - O.y);
	const nx = sumLen > 1 ? -(by - O.y) / sumLen : 0;
	const ny = sumLen > 1 ? (bx - O.x) / sumLen : 1;
	const norm = deg % 360;
	const side = norm <= 180 ? -1 : 1;
	const sgnB = norm <= 180 ? 1 : -1;
	const e: Entities = {
		a: segment(O.x, O.y, ax, O.y, { arrow: 'end', tone: 'blue', width: 3 }),
		aL: text((O.x + ax) / 2, O.y + 24, '$\\psi_A$', { size: 18, tone: 'blue' }),
		b: segment(ax, O.y, bx, by, { arrow: 'end', tone: 'teal', width: 3 }),
		bL: text(
			ax + 0.7 * LEN * Math.cos(rad) + sgnB * 30 * Math.sin(rad),
			O.y - 0.7 * LEN * Math.sin(rad) + sgnB * 30 * Math.cos(rad),
			'$\\psi_B$',
			{ size: 18, tone: 'teal' }
		),
		work: panel(
			450,
			80,
			330,
			[
				'$|\\psi_A|^2 = |\\psi_B|^2 = 20$',
				'$|\\psi_A + \\psi_B|^2 = 20 + 20 + 2 \\times 20\\cos\\Delta\\phi$',
				`$\\Delta\\phi = ${deg}°$: ${hitsS} a minute`
			],
			{ title: 'Square the sum', size: 15, highlight: 2 }
		)
	};
	if (norm !== 0) e.ang = angle(ax, O.y, 0, deg, { r: 28, label: '$\\Delta\\phi$' });
	if (sumLen > 1) {
		e.sum = segment(O.x, O.y, bx, by, { arrow: 'end', tone: 'accent', width: 4 });
		e.sumL = text(mx + side * nx * 30, my + side * ny * 30, '$\\psi_A + \\psi_B$', {
			size: 17,
			tone: 'accent'
		});
	} else {
		e.sumL = text(O.x + 40, O.y - 40, 'sum: zero', { size: 17, tone: 'accent' });
	}
	return {
		scene: { entities: e },
		metrics: { N: '1 minute of beam', dens: '—', P: '—', hits: `${hitsS} a minute` }
	};
}

// ── step 7: watch the slits ─────────────────────────────────────────────────
function watch(on: boolean) {
	return {
		scene: {
			entities: {
				...apparatus(),
				...screenFill(10000, on ? SMOOTH : BANDS),
				...(on
					? {
							lamp: counter(245, 150, { r: 14, style: 'lamp', tone: 'given' }),
							lampL: text(245, 115, 'detector', { size: 15, tone: 'given' })
						}
					: {}),
				r1: text(665, 210, on ? 'no bands: A + B' : 'bands', {
					size: 18,
					tone: on ? 'error' : 'result'
				})
			}
		},
		metrics: on
			? { N: '10 000', dens: '0.33 per mm', P: '0.033', hits: 'about 330' }
			: { N: '10 000', dens: '0.66 per mm', P: '0.066', hits: 'about 660' }
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'$|\\psi|^2 = 0.66$ per mm',
						'$\\Delta x = 0.1$ mm',
						'$P = 0.66 \\times 0.1 = 0.066$',
						'$10\\,000 \\times 0.066 \\approx 660$'
					],
					{ title: 'Worked: centre strip', size: 17, highlight: 3 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'$|\\psi|^2 = 0.40$ per mm',
								'$\\Delta x = 0.05$ mm',
								'$P = 0.40 \\times 0.05 = 0.02$',
								'$5000 \\times 0.02 = 100$'
							]
						: ['$|\\psi|^2 = 0.40$ per mm', '$\\Delta x = 0.05$ mm', '$P = ?$', 'of 5000: ?'],
					{ title: 'Your turn', size: 17, highlight: revealed ? 3 : undefined }
				),
				rule: text(400, 340, '$P = |\\psi|^2\\,\\Delta x$', { size: 24, tone: 'accent' })
			}
		},
		metrics: {
			N: '5000',
			dens: '0.40 per mm',
			P: revealed ? '0.02' : '?',
			hits: revealed ? '100' : '?'
		}
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...apparatus(),
		...screenFill(10000),
		rules: panel(
			560,
			60,
			220,
			[
				'One event: random',
				'Many: predictable',
				'$|\\psi|^2$: density',
				'$P = |\\psi|^2\\,\\Delta x$',
				'Add $\\psi$s, then square',
				'Path known: no bands'
			],
			{ title: 'Rules', size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'wavefunction',
	title: 'The wavefunction and probability',
	summary:
		'Fire electrons one at a time and each lands at a random spot, yet thousands of them paint the same striped pattern every time. A wave of probability decides where they go.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['uncertainty-principle', 'standing-waves'],
	metrics: [
		{ key: 'N', label: 'Electrons sent' },
		{ key: 'dens', label: 'Density' },
		{ key: 'P', label: 'Chance' },
		{ key: 'hits', label: 'Hits' }
	],
	goals: [
		{
			text: 'See that one quantum event is random, but the pattern of many is predictable',
			step: 2
		},
		{
			text: 'Use $|\\psi|^2$ as a probability density: $P = |\\psi|^2\\,\\Delta x$, with total probability 1',
			step: 4
		},
		{
			text: 'Add wavefunctions, not probabilities, for paths you can’t tell apart, and explain the dark bands',
			step: 6
		},
		{ text: 'Calculate how many particles to expect in a strip of the screen', step: 8 }
	],
	steps: [
		{
			short: 'One at a time',
			chapter: 'problem',
			title: 'Where will the next electron land?',
			body: [
				'Fire electrons at a wall with two narrow slits, so slowly that only <b>one electron</b> is in the apparatus at a time. Behind the slits, a screen glows with a tiny dot wherever an electron hits.',
				'Seven electrons have landed, each at one spot, scattered with no clear order. Where will the eighth one land? <b>Can anyone say?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'This has really been done, with electrons, atoms and even large molecules. In 1989 a team at Hitachi in Japan filmed electron dots appearing one by one.'
			},
			changes: ['+ electron gun and two slits', '+ screen with 7 dots', '+ the question'],
			metrics: { N: '7', dens: '?', P: '?', hits: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Thousands of dots',
			chapter: 'explore',
			title: 'Send more and more electrons',
			body: [
				'Drag the slider to send more electrons. Each one still lands as a single dot, at a spot nobody can predict. But as the dots pile up, <b>bands appear</b>: bright where many land, dark where almost none do.',
				'The bands are 1.0 mm apart: the interference pattern you saw when electrons diffract. One landing is random. <b>The pattern is not</b>: run it again and you get the same bands.'
			],
			callout: {
				kind: 'insight',
				text: 'Quantum physics can’t tell you where one electron will land. It tells you exactly how likely each spot is.'
			},
			changes: [
				'+ slider: electrons sent',
				'+ histogram of hits',
				'~ screen fills with dots, then glows'
			],
			metrics: more(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Electrons sent',
						min: 1,
						max: 10000,
						value: 10,
						snaps: [1, 10, 100, 1000, 10000]
					}
				]
			},
			scene: more(10).scene,
			live: (v) => more(Number(v.n))
		},
		{
			short: 'The wavefunction',
			chapter: 'insight',
			title: 'A wave that tells you the odds',
			body: [
				'Each electron travels as a wave, called its <b>wavefunction</b> $\\psi$ (the Greek letter psi). Like a wave on a string, it has crests and troughs, and can be positive or negative. It passes through both slits and interferes with itself.',
				'Square it and you get the pattern. <b>$|\\psi|^2$ is the probability density</b>: big where electrons often land, zero at the dark bands. Switch between $\\psi$ and $|\\psi|^2$.'
			],
			callout: {
				kind: 'concept',
				text: 'In general $\\psi$ is a complex number, with a size and a phase. $|\\psi|^2$ means its size squared, which is never negative, as a probability must be.'
			},
			changes: ['− apparatus', '+ graph of the wavefunction', '+ ψ / |ψ|² switch'],
			metrics: waveGraph(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'curve',
				label: 'Show',
				value: 'psi',
				options: [
					{ value: 'psi', label: 'ψ' },
					{ value: 'sq', label: '|ψ|²' }
				]
			},
			scene: waveGraph(false).scene,
			live: (v) => waveGraph(String(v.curve) === 'sq')
		},
		{
			short: 'Area is chance',
			chapter: 'derive',
			title: 'From $|\\psi|^2$ to a probability',
			body: [
				'$|\\psi|^2$ is a density, measured per mm, like people per km of road. To get a chance, multiply by a width. The chance of landing in a narrow strip of width $\\Delta x$ is <b>$P = |\\psi|^2\\,\\Delta x$</b>: the area under the curve over that strip.',
				'At the centre $|\\psi|^2 = 0.66$ per mm. For a strip 0.1 mm wide, $P = 0.66 \\times 0.1 = 0.066$ (per mm × mm: no unit, as a chance should be). Out of 10 000 electrons, about 660 land there.',
				'The electron must land somewhere, so the <b>total area under $|\\psi|^2$ is 1</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Max Born proposed this rule in 1926. It won him the Nobel Prize in 1954.'
			},
			changes: ['~ graph shows |ψ|² only', '+ a strip 0.1 mm wide', '+ the working'],
			metrics: { N: '10 000', dens: '0.66 per mm', P: '0.066', hits: 'about 660' },
			scene: { entities: strip() }
		},
		{
			short: 'Open both slits',
			chapter: 'predict',
			title: 'Can a second slit mean fewer hits?',
			body: [
				'Run the beam for one minute with only slit A open. In a small strip at the marked spot, 0.5 mm from the centre, 20 electrons land. With only slit B open, 20 land there too. Now open both slits and run it again.'
			],
			revealBody: [
				'<b>None land there.</b> The spot is a dark band. Opening a second path stopped electrons arriving.',
				'Probabilities did not add. The wavefunctions did: $\\psi = \\psi_A + \\psi_B$. At this spot $\\psi_A$ and $\\psi_B$ are equal and opposite, so they cancel, and $|\\psi|^2 = 0$.'
			],
			callout: {
				kind: 'warn',
				text: 'For paths you can’t tell apart, add the wavefunctions first, then square. Adding the probabilities, 20 + 20 = 40, is the mistake.'
			},
			changes: [
				'− the strip and the working',
				'+ one-slit pattern and the marked spot',
				'~ (after you answer) + both-slit pattern'
			],
			metrics: bothSlits(false).metrics,
			predict: {
				question: 'With both slits open, at the marked spot each minute…',
				choices: [
					{
						text: '40 land: 20 through each slit',
						hint: 'That is adding probabilities, as for paint pellets. Look back at the pattern: 0.5 mm from the centre is a dark band.'
					},
					{
						text: '20 land: each electron uses only one slit',
						hint: 'Then the pattern would be one smooth hump with no dark bands. The dark bands say something cancels.'
					},
					{ text: 'none land', correct: true },
					{
						text: '80 land: the two slits help each other',
						hint: 'About four times one slit happens at the bright bands. 0.5 mm out is halfway between two of them.'
					}
				]
			},
			scene: bothSlits(false).scene,
			live: ({ revealed }) => bothSlits(revealed === true)
		},
		{
			short: 'Adding arrows',
			chapter: 'derive',
			title: 'Why the waves can cancel',
			body: [
				'Think of each wavefunction as an arrow. Its length is its size, and its direction is its <b>phase</b>: how far through its cycle the wave is. The two waves reach a spot along different path lengths, so their arrows point different ways.',
				'Add the arrows tip to tail, then square the length. By the cosine rule, $|\\psi_A + \\psi_B|^2 = 20 + 20 + 2 \\times 20\\cos\\Delta\\phi$. The last part, the <b>interference term</b>, can be positive or negative.',
				'Drag the phase difference $\\Delta\\phi$. In step (0°): 80 a minute, four times one slit. Opposite (180°): 0.'
			],
			callout: {
				kind: 'tip',
				text: 'Arrows like these are complex numbers drawn on a plane. That is why quantum physics needs complex numbers: adding them is adding arrows.'
			},
			changes: ['− graph', '+ the two arrows and their sum', '+ phase slider', '+ the working'],
			metrics: arrows(60).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'phi', label: 'Phase difference Δφ (°)', min: 0, max: 360, step: 30, value: 60 }
				]
			},
			scene: arrows(60).scene,
			live: (v) => arrows(Number(v.phi))
		},
		{
			short: 'Watch the slits',
			chapter: 'insight',
			title: 'Look at the slits, lose the bands',
			body: [
				'Put a detector at the slits that flashes whenever an electron passes, so you know which slit each one used. Now the two paths <b>can be told apart</b>.',
				'Switch it on. The bands vanish, and you get one smooth hump: slit A’s hits plus slit B’s hits. Knowing the path means adding probabilities, not wavefunctions.'
			],
			callout: {
				kind: 'concept',
				text: 'Any way of finding out the path washes out the bands. For example, a detector that nudges the electron to see it gives it enough sideways momentum to smear the bands: the uncertainty principle at work.'
			},
			changes: ['− arrows and working', '+ apparatus with 10 000 electrons', '+ detector switch'],
			metrics: watch(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'det',
				label: 'Detector',
				value: 'off',
				options: [
					{ value: 'off', label: 'No detector' },
					{ value: 'on', label: 'Detector on' }
				]
			},
			scene: watch(false).scene,
			live: (v) => watch(String(v.det) === 'on')
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many land in the strip?',
			body: [
				'Somewhere on the screen, $|\\psi|^2 = 0.40$ per mm. You send 5000 electrons. About how many land in a strip 0.05 mm wide there?'
			],
			revealBody: [
				'$P = |\\psi|^2\\,\\Delta x = 0.40 \\times 0.05 = 0.02$: a 2% chance for each electron.',
				'Out of 5000: $0.02 \\times 5000 = 100$ electrons. Expect close to 100, not exactly: the count itself is random.'
			],
			changes: [
				'− apparatus',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'About … electrons land in the strip.',
				answer: 100,
				tolerance: 5,
				hints: [
					{
						values: [2000],
						text: 'That is $0.40 \\times 5000$. Multiply by the strip’s width too: $|\\psi|^2$ is per mm.'
					},
					{
						values: [0.02],
						text: 'That is the chance for one electron. How many is that out of 5000?'
					}
				],
				otherHint:
					'Chance for one electron $= |\\psi|^2 \\times \\Delta x$. Then multiply by the number of electrons.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>One quantum event is <b>random</b>; the pattern of many events is predictable.</li><li>A particle’s <b>wavefunction</b> $\\psi$ is a wave; $|\\psi|^2$ is the probability density.</li><li>The chance of finding it in a narrow strip is $P = |\\psi|^2\\,\\Delta x$; the total area under $|\\psi|^2$ is 1.</li><li>For paths you can’t tell apart, <b>add the wavefunctions, then square</b>: they can cancel.</li><li>Find out which path, and the interference disappears.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: trap an electron in a box. Its wavefunction must fit like a wave on a guitar string, and that is why its energy comes in steps.'
			},
			changes: ['− panels', '+ apparatus', '+ recap card'],
			metrics: { N: '10 000', dens: '0.66 per mm', P: '0.066', hits: 'about 660' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Near a spot on the screen $|\\psi|^2 = 0.30$ per mm. Out of 2000 electrons, about how many land in a 0.20 mm strip there?',
			answer: 120,
			tolerance: 1,
			unit: 'electrons',
			explain:
				'$P = |\\psi|^2\\,\\Delta x = 0.30 \\times 0.20 = 0.06$, and $0.06 \\times 2000 = 120$.'
		},
		{
			kind: 'choice',
			question:
				'A detector is placed at the slits to find which slit each electron goes through. The screen now shows…',
			choices: [
				{ text: 'the same interference fringes' },
				{ text: 'no interference fringes', correct: true },
				{ text: 'twice as many fringes' },
				{ text: 'no electrons at all' }
			],
			explain:
				'Once the path is known you add probabilities, not wavefunctions, so nothing cancels and the fringes vanish.'
		},
		{
			kind: 'choice',
			question: 'A single electron is fired at the two slits. Where it lands is…',
			choices: [
				{ text: 'exactly predictable' },
				{ text: 'random, but more likely where $|\\psi|^2$ is large', correct: true },
				{ text: 'always the centre of the screen' },
				{ text: 'always behind one slit' }
			],
			explain: 'One quantum event is random; $|\\psi|^2$ only gives the chance of each place.'
		}
	]
};

export default lesson;
