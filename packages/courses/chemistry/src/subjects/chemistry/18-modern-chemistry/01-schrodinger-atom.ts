import type { Entity } from '@dfs/engine';
import { orbital } from '@dfs/kit-chem-2d';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/01-schrodinger-atom.md
 * The electron cloud is built from a math-2d `plot` of tiny dashes (no cloud
 * entity in the kits), sampled with a seeded random generator so it never
 * changes. a0 = 0.053 nm. 1s: chance per shell ∝ r² e^(−2r/a0), peak at a0,
 * 90 % inside 2.66 a0 = 0.141 nm. 2s node 0.106 nm, peak 0.277 nm; 2p peak
 * 0.212 nm; 3s nodes 0.101 and 0.376 nm, peak 0.693 nm.
 */

type Entities = Record<string, Entity>;
type Orb = '1s' | '2s' | '2p' | '3s';

const A0 = 0.053;
/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** Chance per shell at distance r (in units of a0), not normalised. */
const RADIAL: Record<Orb, (r: number) => number> = {
	'1s': (r) => r * r * Math.exp(-2 * r),
	'2s': (r) => r * r * (2 - r) ** 2 * Math.exp(-r),
	'2p': (r) => r ** 4 * Math.exp(-r),
	'3s': (r) => r * r * (27 - 18 * r + 2 * r * r) ** 2 * Math.exp((-2 * r) / 3)
};

/** Radius (a0) that holds about 97 % of the chance: the drawn edge of each cloud. */
const CLIP: Record<Orb, number> = { '1s': 3.5, '2s': 11, '2p': 10, '3s': 23 };

const peakOf = (f: (r: number) => number, rmax: number) => {
	let best = 0;
	for (let i = 1; i <= 2000; i++) best = Math.max(best, f((rmax * i) / 2000));
	return best;
};
const PEAK: Record<Orb, number> = {
	'1s': peakOf(RADIAL['1s'], 30),
	'2s': peakOf(RADIAL['2s'], 30),
	'2p': peakOf(RADIAL['2p'], 30),
	'3s': peakOf(RADIAL['3s'], 30)
};

/** Seeded random numbers (mulberry32), so every cloud is the same every time. */
function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * Dots sampled from an orbital, centred at (cx, cy); `px` scene units per a0.
 * Each dot is a tiny dash; NaN breaks the line between dots.
 */
function cloudPoints(orb: Orb, cx: number, cy: number, px: number, n: number, seed: number) {
	const rand = rng(seed);
	const f = RADIAL[orb];
	const rmax = CLIP[orb];
	const pk = peakOf(f, rmax);
	const pts: number[] = [];
	let made = 0;
	let guard = 0;
	while (made < n && guard < 200000) {
		guard++;
		const r = rand() * rmax;
		if (rand() * pk > f(r)) continue;
		const cz = 2 * rand() - 1;
		if (orb === '2p' && rand() > cz * cz) continue;
		const phi = 2 * Math.PI * rand();
		const sz = Math.sqrt(1 - cz * cz);
		const x = cx + r * px * sz * Math.cos(phi);
		const y = cy - r * px * cz;
		pts.push(x, y, x + 2.4, y, x + 2.4, NaN);
		made++;
	}
	return pts;
}

const cloud = (orb: Orb, cx: number, cy: number, px: number, n = 400, seed = 7) =>
	plot(S, cloudPoints(orb, cx, cy, px, n, seed), { tone: 'blue', width: 2.4 });

/** The standard 1s cloud: 40 scene units per a0 (128 units = 3.2 a0 across the edge). */
const PX1 = 40;
const cloud1s = (cx: number, cy: number) => {
	const e = cloud('1s', cx, cy, PX1, 400, 11);
	// Trim the far tail so the cloud stays 128 units wide.
	const p = e.points;
	const kept: number[] = [];
	for (let i = 0; i < p.length; i += 6) {
		if (Math.hypot(p[i]! - cx, p[i + 1]! - cy) <= 128) kept.push(...p.slice(i, i + 6));
	}
	return { ...e, points: kept };
};

const pct = (v: number) => `${Math.round(v * 100)}%`;
const inside1s = (x: number) => 1 - Math.exp(-2 * x) * (1 + 2 * x + 2 * x * x);

// ── step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		bohrPath: circle(190, 200, 40, { tone: 'blue', dashed: true }),
		nuc: counter(190, 200, { r: 7, tone: 'error', text: '' }),
		bohrE: counter(230, 200, { r: 6, tone: 'blue', text: '' }),
		bohrL: text(190, 300, 'Bohr’s picture', { size: 18 }),
		bohrL2: text(190, 332, 'a circle of radius 0.053 nm', { size: 15, tone: 'muted' }),
		cloud: cloud1s(560, 200),
		cloudL: text(560, 365, '400 snapshots, overlaid', { size: 16 }),
		why: text(560, 405, 'Why a cloud?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: a standing wave on a string ─────────────────────────────────────
function stringWave(raw: number) {
	const N = Math.min(4, Math.max(1, Math.round(raw * 2) / 2));
	const whole = Math.abs(N - Math.round(N)) < 1e-9;
	const wave: number[] = [];
	const ghost: number[] = [];
	for (let i = 0; i <= 200; i++) {
		const t = i / 200;
		const s = Math.sin(N * Math.PI * t);
		wave.push(100 + 400 * t, 200 - 60 * s);
		ghost.push(100 + 400 * t, 200 + 60 * s);
	}
	const e: Entities = {
		postL: rect(88, 160, 12, 80, { tone: 'muted', fill: 0.9 }),
		postR: rect(500, 160, 12, 80, { tone: 'muted', fill: 0.9 }),
		rest: segment(100, 200, 500, 200, { width: 1, tone: 'muted', dashed: true }),
		ghost: plot(S, ghost, { tone: 'blue', width: 2, dashed: true, alpha: 0.4 }),
		wave: plot(S, wave, { tone: whole ? 'blue' : 'error', width: 3 }),
		strL: text(300, 310, 'a string tied at both ends', { size: 15, tone: 'muted' }),
		h1: text(650, 140, `${N} ${N === 1 ? 'hump' : 'humps'}`, {
			size: 22,
			tone: whole ? 'result' : 'error'
		})
	};
	const nodes = whole ? N - 1 : 0;
	for (let k = 1; k <= 3; k++) {
		const on = whole && k <= nodes;
		e[`nd${k}`] = counter(on ? 100 + (400 * k) / N : 300, 200, {
			r: 6,
			tone: 'error',
			text: '',
			alpha: on ? 1 : 0
		});
	}
	if (whole) {
		e.h2 = text(650, 190, `${nodes} ${nodes === 1 ? 'node' : 'nodes'}`, { size: 18 });
		e.h3 = text(650, 240, 'it fits: allowed', { size: 18, tone: 'result' });
	} else {
		e.endMark = counter(500, 200 - 60 * Math.sin(N * Math.PI), { r: 7, tone: 'error', text: '' });
		e.h2 = text(650, 190, 'the end can’t move:', { size: 18 });
		e.h3 = text(650, 240, 'not allowed', { size: 18, tone: 'error' });
	}
	return {
		scene: { entities: e },
		metrics: { orb: '?', r: '?', P: '?', nodes: whole ? String(nodes) : 'not allowed' }
	};
}

// ── steps 3–4: ψ and ψ² for 1s ──────────────────────────────────────────────
const G: Frame = { x: 70, y: 80, w: 320, h: 250, xmin: 0, xmax: 0.2, ymin: 0, ymax: 1.1 };

function curve(f: Frame, fn: (r: number) => number) {
	const pts: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const r = f.xmin + ((f.xmax - f.xmin) * i) / 120;
		pts.push(r, fn(r));
	}
	return pts;
}

function waveGraph(revealed: boolean | null): Entities {
	const e: Entities = {
		ax: axes(G, { xstep: 0.05, ystep: 0.5, xlabel: 'distance from nucleus (nm)' }),
		psi: plot(
			G,
			curve(G, (r) => Math.exp(-r / A0)),
			{ tone: 'blue', width: 3 }
		),
		psi2: plot(
			G,
			curve(G, (r) => Math.exp((-2 * r) / A0)),
			{
				tone: 'accent',
				width: 3,
				dashed: true
			}
		),
		lgPsi: text(250, 105, 'wave height $\\psi$', { size: 15, tone: 'blue', anchor: 'start' }),
		lgPsi2: text(250, 135, 'density $\\psi^2$', { size: 15, tone: 'accent', anchor: 'start' }),
		cloud: cloud1s(610, 200),
		cloudL: text(610, 372, '$\\psi^2$ big → thick cloud', { size: 16 })
	};
	if (revealed === false) e.q = text(230, 50, '?', { size: 24, tone: 'unknown' });
	if (revealed === true) {
		e.chance = plot(
			G,
			curve(G, (r) => ((r / A0) ** 2 * Math.exp((-2 * r) / A0)) / Math.exp(-2)),
			{ tone: 'result', width: 3 }
		);
		e.peakLine = segment(G.x + (A0 / 0.2) * G.w, G.y + G.h, G.x + (A0 / 0.2) * G.w, G.y + 8, {
			width: 1.5,
			tone: 'result',
			dashed: true
		});
		e.lgP = text(250, 165, 'chance at distance $r$', { size: 15, tone: 'result', anchor: 'start' });
		e.q = text(160, 50, 'most likely: 0.053 nm', { size: 17, tone: 'result' });
	}
	return e;
}

// ── step 5: density × room ─────────────────────────────────────────────────
const F5: Frame = { x: 440, y: 50, w: 310, h: 140, xmin: 0, xmax: 3, ymin: 0, ymax: 1.15 };
const relChance = (x: number) => (x * x * Math.exp(-2 * x)) / Math.exp(-2);
const trim = (v: number) => String(Number(v.toFixed(2)));

function shells(raw: number) {
	const x = Math.min(3, Math.max(0.25, Math.round(raw * 4) / 4));
	const dens = Math.exp(-2 * x);
	const densTxt = dens >= 0.1 ? pct(dens) : `${(dens * 100).toFixed(1)}%`;
	const rel = relChance(x);
	const best = Math.abs(x - 1) < 1e-9;
	const pts: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const v = (3 * i) / 120;
		pts.push(v, relChance(v));
	}
	return {
		scene: {
			entities: {
				cloud: cloud1s(200, 225),
				shell: circle(200, 225, PX1 * x, { tone: 'result' }),
				nuc: counter(200, 225, { r: 5, tone: 'error', text: '' }),
				ax: axes(F5, { xstep: 1, ystep: 1, xlabel: 'distance (× 0.053 nm)' }),
				chance: plot(F5, pts, { tone: 'result', width: 3 }),
				dot: point(F5, x, rel, { tone: 'result' }),
				work: panel(
					420,
					250,
					360,
					[
						`density $\\psi^2$: ${densTxt} of the centre`,
						`room in the shell: ${trim(x * x)} × (at 0.053 nm)`,
						`chance $\\propto 4\\pi r^2 \\psi^2$: ${best ? 'the most' : `${rel.toFixed(2)} × the most`}`
					],
					{ title: 'One thin shell', size: 16, lineH: 40, highlight: 2 }
				)
			}
		},
		metrics: { orb: '1s', r: `${(x * A0).toFixed(3)} nm`, P: pct(inside1s(x)), nodes: '0' }
	};
}

// ── step 6: 1s, 2s, 2p, 3s ──────────────────────────────────────────────────
const F6: Frame = { x: 440, y: 60, w: 310, h: 220, xmin: 0, xmax: 1.2, ymin: 0, ymax: 1.15 };
interface OrbInfo {
	nodes: string;
	peak: string;
	line1: string;
	radial: number[];
	angular: boolean;
}
const INFO: Record<Orb, OrbInfo> = {
	'1s': { nodes: '0', peak: '0.053', line1: 'no nodes', radial: [], angular: false },
	'2s': {
		nodes: '1 radial',
		peak: '0.277',
		line1: '1 ball-shaped node at 0.106 nm',
		radial: [0.106],
		angular: false
	},
	'2p': {
		nodes: '1 angular',
		peak: '0.212',
		line1: '1 flat node through the nucleus',
		radial: [],
		angular: true
	},
	'3s': {
		nodes: '2 radial',
		peak: '0.693',
		line1: '2 ball nodes: 0.101 and 0.376 nm',
		radial: [0.101, 0.376],
		angular: false
	}
};

function orbitals(raw: string) {
	const orb: Orb = raw === '1s' || raw === '2p' || raw === '3s' ? raw : '2s';
	const info = INFO[orb];
	const px = 130 / CLIP[orb];
	const pts: number[] = [];
	for (let i = 0; i <= 240; i++) {
		const nm = (1.2 * i) / 240;
		pts.push(nm, RADIAL[orb](nm / A0) / PEAK[orb]);
	}
	const e: Entities = {
		cloud: cloud(orb, 210, 225, px, 500, 23),
		nuc: counter(210, 225, { r: 4, tone: 'error', text: '' }),
		cloudL: text(210, 395, `${orb} (scaled to fit)`, { size: 16 }),
		ax: axes(F6, { xstep: 0.2, ystep: 1, xlabel: 'distance from nucleus (nm)' }),
		chance: plot(F6, pts, { tone: 'result', width: 3 }),
		c1: text(595, 345, info.line1, { size: 16 }),
		c2: text(595, 385, `most likely: ${info.peak} nm`, { size: 16, tone: 'result' })
	};
	for (let k = 0; k < 2; k++) {
		const nm = info.radial[k];
		const on = nm !== undefined;
		e[`rn${k}`] = circle(210, 225, on ? (nm / A0) * px : 20, {
			tone: 'error',
			dashed: true,
			alpha: on ? 1 : 0
		});
		e[`rp${k}`] = point(F6, on ? nm : 0.5, 0, { tone: 'error', alpha: on ? 1 : 0 });
	}
	e.an = segment(70, 225, 350, 225, {
		width: 2,
		tone: 'error',
		dashed: true,
		alpha: info.angular ? 1 : 0
	});
	return {
		scene: { entities: e },
		metrics: { orb, r: `${info.peak} nm`, P: '—', nodes: info.nodes }
	};
}

// ── step 7: counting nodes ─────────────────────────────────────────────────
function counting(revealed: boolean) {
	const e: Entities = {
		rules: panel(
			30,
			60,
			370,
			[
				'all nodes $= n - 1$',
				'angular (flat) $= l$: s 0, p 1, d 2',
				'radial (ball) $= n - l - 1$',
				'3s: 2 radial, 0 angular',
				'3d: 0 radial, 2 angular'
			],
			{ title: 'Counting nodes', size: 16, lineH: 44 }
		),
		p2: orbital(510, 180, 'pz', { r: 60, label: '2p: 1 flat node' }),
		p2n: segment(445, 180, 575, 180, { width: 2, tone: 'error', dashed: true }),
		d3: orbital(690, 180, 'dxy', { r: 60, label: '3d: 2 flat nodes' }),
		d3h: segment(625, 180, 755, 180, { width: 2, tone: 'error', dashed: true }),
		d3v: segment(690, 115, 690, 245, { width: 2, tone: 'error', dashed: true })
	};
	if (revealed) {
		e.a1 = text(600, 350, '4p: $4 - 1 - 1 = 2$ radial', { size: 18, tone: 'result' });
		e.a2 = text(600, 390, '+ 1 angular = 3 nodes', { size: 17, tone: 'result' });
	} else {
		e.a1 = text(600, 350, '4p: radial nodes = ?', { size: 18, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: { orb: '4p', r: '—', P: '—', nodes: revealed ? '2 radial + 1 angular' : '?' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		cloud: cloud1s(190, 225),
		cloudL: text(190, 385, 'hydrogen 1s', { size: 16 }),
		rules: panel(
			370,
			40,
			410,
			[
				'Orbital = a wave pattern that fits',
				'$\\psi^2$ = chance per bit of space',
				'Chance at $r \\propto 4\\pi r^2\\psi^2$',
				'1s: most likely at 0.053 nm',
				'Nodes: $n - 1$; $l$ angular, $n - l - 1$ radial',
				'More nodes → more energy'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'schrodinger-atom',
	title: 'The Schrödinger atom: orbitals as waves',
	summary:
		'Bohr drew the electron on a neat circle, but it turns up as a fuzzy cloud. Treat it as a trapped wave and the cloud, its shape and its nodes all follow.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['orbitals', 'quantum-numbers'],
	metrics: [
		{ key: 'orb', label: 'Orbital' },
		{ key: 'r', label: 'Distance' },
		{ key: 'P', label: 'Chance inside' },
		{ key: 'nodes', label: 'Nodes' }
	],
	goals: [
		{
			text: 'Explain why a trapped wave can only take certain patterns, with whole numbers of humps',
			step: 2
		},
		{
			text: 'Say what $\\psi$ and $\\psi^2$ mean, and why an orbital is a cloud of chance, not a path',
			step: 4
		},
		{
			text: 'Use “density × room” to find the most likely distance of hydrogen’s 1s electron, 0.053 nm',
			step: 5
		},
		{
			text: 'Count the nodes of any orbital: $n - 1$ in all, $l$ angular and $n - l - 1$ radial',
			step: 7
		}
	],
	steps: [
		{
			short: 'Where is it?',
			chapter: 'problem',
			title: 'Where exactly is hydrogen’s electron?',
			body: [
				'Bohr drew hydrogen’s electron on a neat circle 0.053 nm from the nucleus (1 nm is a millionth of a millimetre). Now imagine you could snap the electron’s position 400 times and lay all the snaps on top of each other.',
				'You would not see a circle. You would see a <b>fuzzy cloud</b>, thickest in the middle and fading out with no edge. Why a cloud, and why this shape?'
			],
			callout: {
				kind: 'concept',
				text: 'Each dot is one imagined snapshot. A measurement really does find the electron at one spot, but a different spot each time.'
			},
			changes: ['+ Bohr’s circle', '+ cloud of 400 snapshots'],
			metrics: { orb: '?', r: '?', P: '?', nodes: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Waves that fit',
			chapter: 'explore',
			title: 'A trapped wave can only make certain patterns',
			body: [
				'Pluck a veena or guitar string. Both ends are tied down, so it can only vibrate in patterns that fit: 1 hump, 2 humps, 3 humps… never 2½.',
				'Points on the string that never move are called <b>nodes</b>. More humps means more nodes, and more energy in the vibration. Drag the slider.'
			],
			callout: {
				kind: 'concept',
				text: 'A wave that is trapped can only take certain shapes. That is where “only certain energies” comes from.'
			},
			changes: ['− Bohr’s circle and cloud', '+ string with a standing wave', '+ slider: humps'],
			metrics: stringWave(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'N', label: 'Humps', min: 1, max: 4, step: 0.5, value: 1 }]
			},
			scene: stringWave(1).scene,
			live: (v) => stringWave(Number(v.N))
		},
		{
			short: 'The electron wave',
			chapter: 'insight',
			title: 'Schrödinger: the electron is a wave trapped by the nucleus',
			body: [
				'In 1926 Erwin Schrödinger treated the electron as a wave held in by the pull of the nucleus, like the string held at its ends. His equation gives the wave patterns that fit, and the energy of each. Each pattern is an <b>orbital</b>.',
				'The height of the wave is written $\\psi$ (psi). Max Born found what it means: $\\psi^2$ at a point tells you how likely the electron is to be found there. Where $\\psi^2$ is big, the cloud is thick.'
			],
			callout: {
				kind: 'insight',
				text: 'For hydrogen, Schrödinger’s energies come out the same as Bohr’s: $-13.6\\ \\text{eV}/n^2$. What is new is the shape of each level.'
			},
			changes: ['− string and slider', '+ graph of ψ and ψ² for 1s', '+ the 1s cloud'],
			metrics: { orb: '1s', r: '?', P: '?', nodes: '0' },
			scene: { entities: waveGraph(null) }
		},
		{
			short: 'Most likely place',
			chapter: 'predict',
			title: 'At what distance is the electron found most often?',
			body: [
				'The cloud is thickest right at the nucleus: $\\psi^2$ is biggest at $r = 0$. So at what distance from the nucleus will your snapshots find the electron most often?'
			],
			revealBody: [
				'The answer is <b>about 0.053 nm</b>, Bohr’s radius. Snapshots very close to the nucleus are rare, even though the cloud is thickest there.',
				'But the electron is not stuck at 0.053 nm. It turns up nearer and further too; 0.053 nm is only the single most likely distance. The next step shows why.'
			],
			callout: {
				kind: 'warn',
				text: 'An orbital is not a path that the electron travels along. It is a map of where the electron is likely to be found.'
			},
			changes: [
				'+ “?” over the graph',
				'~ (after you answer) the chance-at-distance curve and its peak'
			],
			metrics: { orb: '1s', r: '?', P: '?', nodes: '0' },
			predict: {
				question: 'The electron is found most often…',
				choices: [
					{
						text: 'exactly 0.053 nm away every time, on Bohr’s circle',
						hint: 'Each snapshot finds it somewhere different: nearer, further, in any direction. There is no circle.'
					},
					{
						text: 'right at the nucleus, where the cloud is thickest',
						hint: 'The cloud is densest there, but there is very little room close to the nucleus. Count snapshots at each distance, not per bit of space.'
					},
					{ text: 'around 0.053 nm, but also nearer and further', correct: true },
					{
						text: 'at every distance equally often',
						hint: 'Look at the cloud: the dots thin out far away.'
					}
				]
			},
			scene: { entities: waveGraph(false) },
			live: ({ revealed }) => ({
				scene: { entities: waveGraph(revealed === true) },
				metrics: { orb: '1s', r: revealed === true ? '0.053 nm' : '?', P: '?', nodes: '0' }
			})
		},
		{
			short: 'Density × room',
			chapter: 'derive',
			title: 'Why the most likely distance isn’t zero',
			body: [
				'Picture the cloud as thin shells, like the layers of an onion. The chance of finding the electron in one shell is (how dense the cloud is there) × (how much room the shell has).',
				'Near the nucleus the cloud is dense but a shell is tiny. Far out a shell is huge but the cloud is thin. The product, $P(r) \\propto 4\\pi r^2 \\psi^2$, peaks in between: at <b>exactly 0.053 nm</b> for hydrogen’s 1s. Slide the shell out and watch.'
			],
			callout: {
				kind: 'tip',
				text: 'Add up all the shells out to 0.141 nm and you have 90% of the chance. Textbook orbital drawings show this 90% surface; the cloud itself has no edge.'
			},
			changes: [
				'− graph of ψ and ψ²',
				'+ a thin shell in the cloud',
				'+ graph of chance at each distance',
				'+ working: density × room',
				'+ slider: shell distance'
			],
			metrics: shells(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'x',
						label: 'Shell distance (× 0.053 nm)',
						min: 0.25,
						max: 3,
						step: 0.25,
						value: 1
					}
				]
			},
			scene: shells(1).scene,
			live: (v) => shells(Number(v.x))
		},
		{
			short: 'Nodes appear',
			chapter: 'explore',
			title: 'Bigger orbitals: more wiggles, more nodes',
			body: [
				'Like the string, the electron wave can wiggle more. Each extra wiggle adds a <b>node</b>: a place where $\\psi = 0$, so the electron is never found there. A 2s orbital has a node shaped like a ball; a 2p has a flat one through the nucleus.',
				'The rule: an orbital with principal quantum number $n$ has $n - 1$ nodes. $l$ of them are flat or cone-shaped (angular nodes); the other $n - l - 1$ are balls (radial nodes). Pick an orbital.'
			],
			callout: {
				kind: 'insight',
				text: 'More nodes means more wiggles and more energy, the same way more humps on a string do. Bigger $n$ also means a bigger cloud: compare the graphs for 1s and 3s.'
			},
			changes: [
				'− shell, panel and slider',
				'+ cloud of the chosen orbital, with its nodes',
				'+ its chance-at-distance graph',
				'+ toggle: 1s, 2s, 2p, 3s'
			],
			metrics: orbitals('2s').metrics,
			interact: {
				kind: 'toggle',
				key: 'orb',
				label: 'Orbital',
				value: '2s',
				options: [
					{ value: '1s', label: '1s' },
					{ value: '2s', label: '2s' },
					{ value: '2p', label: '2p' },
					{ value: '3s', label: '3s' }
				]
			},
			scene: orbitals('2s').scene,
			live: (v) => orbitals(String(v.orb))
		},
		{
			short: 'Count the nodes',
			chapter: 'technique',
			title: 'How many ball-shaped nodes does a 4p orbital have?',
			body: [
				'Use the rule. A 4p orbital has $n = 4$, and every p orbital has $l = 1$. How many radial (ball-shaped) nodes does it have?'
			],
			revealBody: [
				'Radial nodes $= n - l - 1 = 4 - 1 - 1 = 2$. Add the one flat node ($l = 1$) and the total is 3, which is $n - 1$, as it must be.'
			],
			callout: {
				kind: 'concept',
				text: 'Chemists care about nodes because they decide how orbitals overlap when atoms bond. That is the next lesson.'
			},
			changes: [
				'− cloud, graph and toggle',
				'+ node-counting rules',
				'+ 2p and 3d shapes',
				'~ (after you answer) the 4p count'
			],
			metrics: counting(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'A 4p orbital has … radial nodes.',
				answer: 2,
				tolerance: 0,
				hints: [
					{
						values: [3],
						text: '3 is the total, $n - 1$. One of those is the flat (angular) node; take it away.'
					},
					{
						values: [4],
						text: 'The total number of nodes is one less than $n$: a 1s has none.'
					},
					{
						values: [1],
						text: 'That is the number of flat (angular) nodes, $l = 1$. Count the ball-shaped ones: $n - l - 1$.'
					}
				],
				otherHint: 'Radial nodes $= n - l - 1$, with $n = 4$ and $l = 1$ for a p orbital.'
			},
			scene: counting(false).scene,
			live: ({ revealed }) => counting(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An electron in an atom is a <b>wave trapped by the nucleus</b>. Only certain patterns fit: these are the orbitals, each with its own energy.</li><li>$\\psi^2$ tells you how likely the electron is to be found at a point. An orbital is a cloud of chance, not a path.</li><li>The chance at distance $r$ is $\\propto 4\\pi r^2\\psi^2$. For hydrogen’s 1s it peaks at 0.053 nm, and 90% of it lies within 0.141 nm.</li><li>An orbital has $n - 1$ nodes: $l$ angular (flat) and $n - l - 1$ radial (ball-shaped).</li><li>More nodes means more energy and a bigger cloud.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when two atoms meet, their electron waves add up or cancel. That builds molecular orbitals, and it explains why oxygen is magnetic.'
			},
			changes: ['− rules, shapes and input', '+ 1s cloud', '+ rules'],
			metrics: { orb: '1s', r: '0.053 nm', P: '90% within 0.141 nm', nodes: '$n - 1$' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 3d orbital has $n = 3$ and $l = 2$. How many radial (ball-shaped) nodes does it have?',
			answer: 0,
			unit: 'nodes',
			explain: 'Radial nodes $= n - l - 1 = 3 - 2 - 1 = 0$. Its $n - 1 = 2$ nodes are both angular.'
		},
		{
			kind: 'choice',
			question: 'What does $\\psi^2$ at a point tell you?',
			choices: [
				{ text: 'how fast the electron is moving there' },
				{ text: 'how likely the electron is to be found there', correct: true },
				{ text: 'the exact path the electron follows' },
				{ text: 'the charge of the nucleus there' }
			],
			explain:
				'Born’s idea: where $\\psi^2$ is big, the electron is likely to be found, so the cloud is thick.'
		},
		{
			kind: 'choice',
			question: 'Which statement about an orbital is right?',
			choices: [
				{ text: 'It is a circular path the electron travels round' },
				{ text: 'It is a hard shell with a sharp edge' },
				{ text: 'It is a cloud of chance with no edge, not a path', correct: true },
				{ text: 'It is the place where the electron can never be' }
			],
			explain:
				'An orbital is one of the wave patterns that fit round the nucleus; it tells you where the electron is likely to be, fading out with no edge.'
		}
	]
};

export default lesson;
