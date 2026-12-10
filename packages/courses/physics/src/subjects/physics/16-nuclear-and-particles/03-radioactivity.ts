import type { Entity } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/03-radioactivity.md
 * No physics kit yet: nuclei are packed `counter`s (as in `isotopes`); alpha
 * and beta beams are arrowed `segment`s, a gamma ray is a wavy open `polygon`
 * ending in a short arrowed `segment`; absorbers are `rect`s; the paths
 * between charged plates are parabolas drawn as open `polygon`s.
 *
 * Numbers: alpha 6.645e-27 kg ÷ electron 9.109e-31 kg = 7295 (about 7,300);
 * a 5 MeV alpha at 34 eV per ion makes 5e6 / 34 = 147,000 ions (about
 * 150,000) in about 4 cm of air. U-238 → Th-234 + He-4: 238 = 234 + 4,
 * 92 = 90 + 2. C-14 → N-14 + e: 14 = 14 + 0, 6 = 7 − 1.
 */

type Entities = Record<string, Entity>;
type Kind = 'a' | 'b' | 'g';

/** Hexagonal lattice points (unit spacing), nearest the centre first. */
const SLOTS: [number, number][] = (() => {
	const pts: [number, number, number, number][] = [];
	for (let i = -4; i <= 4; i++)
		for (let j = -4; j <= 4; j++) {
			const x = i + j / 2;
			const y = (j * Math.sqrt(3)) / 2;
			const d = Math.round(Math.hypot(x, y) * 1000);
			const a = (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI);
			pts.push([x, y, d, a]);
		}
	pts.sort((p, q) => p[2] - q[2] || p[3] - q[3]);
	return pts.slice(0, 24).map(([x, y]) => [x, y]);
})();

/** A nucleus of z protons and n neutrons centred on (cx, cy), ids `${id}0…`. */
function nucleus(
	id: string,
	cx: number,
	cy: number,
	z: number,
	n: number,
	r = 11.5,
	unknown = false
): Entities {
	const total = z + n;
	const pts = SLOTS.slice(0, total);
	const mx = pts.reduce((s, p) => s + p[0], 0) / total;
	const my = pts.reduce((s, p) => s + p[1], 0) / total;
	const gap = 2 * r + 1;
	const out: Entities = {};
	pts.forEach(([x, y], i) => {
		const proton = Math.floor(((i + 1) * z) / total) > Math.floor((i * z) / total);
		out[`${id}${i}`] = counter(cx + (x - mx) * gap, cy + (y - my) * gap, {
			r,
			tone: unknown ? 'unknown' : proton ? 'error' : 'blue',
			...(proton && !unknown ? { text: '+' } : {})
		});
	});
	return out;
}

/** A wavy gamma ray from (x1, y1) to (x2, y2) with an arrowhead; amplitude 6, wavelength 20. */
function gamma(id: string, x1: number, y1: number, x2: number, y2: number, alpha = 1): Entities {
	const len = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const wave = len - 12;
	const pts: number[] = [];
	const n = Math.max(8, Math.round(wave / 4));
	for (let i = 0; i <= n; i++) {
		const s = (wave * i) / n;
		const off = 6 * Math.sin((2 * Math.PI * s) / 20);
		pts.push(
			Math.round((x1 + ux * s - uy * off) * 10) / 10,
			Math.round((y1 + uy * s + ux * off) * 10) / 10
		);
	}
	const ex = x1 + ux * wave;
	const ey = y1 + uy * wave;
	return {
		[`${id}W`]: polygon(pts, { open: true, tone: 'accent', width: 2.5, alpha }),
		[`${id}H`]: segment(ex, ey, x2, y2, { tone: 'accent', width: 2.5, arrow: 'end', alpha })
	};
}

const TONE = { a: 'error', b: 'blue', g: 'accent' } as const;

// ── Step 1: Becquerel's drawer ─────────────────────────────────────────────
const LUMP = [160, 278, 168, 252, 190, 240, 220, 244, 238, 262, 234, 278];

function drawerScene(): Entities {
	const patch = LUMP.map((v, i) => (i % 2 === 0 ? v + 380 : v - 40));
	return {
		drawer: rect(40, 170, 320, 160, { tone: 'muted', fill: 0.12 }),
		handle: rect(345, 235, 15, 30, { tone: 'muted', fill: 0.5 }),
		plate: rect(80, 280, 240, 20, { tone: 'ink', fill: 0.8 }),
		lump: polygon(LUMP, { tone: 'teal', fill: 0.7 }),
		lumpL: text(199, 210, 'uranium', { size: 16 }),
		plateL: text(200, 355, 'plate in black paper', { size: 16, tone: 'muted' }),
		dev: rect(450, 150, 280, 140, { tone: 'muted', fill: 0.15 }),
		patch: polygon(patch, { tone: 'ink', fill: 0.7 }),
		devL: text(590, 312, 'developed plate', { size: 16, tone: 'muted' }),
		ask: text(590, 360, 'No light got in. What did?', { size: 18 }),
		q: text(590, 405, '?', { size: 34, tone: 'unknown' })
	};
}

// ── Step 2: an unstable nucleus and its three radiations ────────────────────
function threeKinds(cx: number, cy: number, small: boolean): Entities {
	if (small)
		return {
			...nucleus('un', cx, cy, 9, 10, 8),
			aArr: segment(cx + 45, cy - 30, cx + 125, cy - 85, {
				tone: 'error',
				width: 2.5,
				arrow: 'end'
			}),
			bArr: segment(cx + 50, cy, cx + 140, cy, { tone: 'blue', width: 2.5, arrow: 'end' }),
			...gamma('gm', cx + 45, cy + 30, cx + 125, cy + 85),
			aL: text(cx + 150, cy - 95, 'α', { size: 22, tone: 'error' }),
			bL: text(cx + 165, cy, 'β', { size: 22, tone: 'blue' }),
			gL: text(cx + 150, cy + 95, 'γ', { size: 22, tone: 'accent' })
		};
	return {
		...nucleus('un', cx, cy, 9, 10),
		unL: text(cx, cy + 90, 'unstable nucleus', { size: 17 }),
		...nucleus('al', 400, 110, 2, 2, 9),
		aArr: segment(cx + 65, cy - 40, 370, 122, { tone: 'error', width: 2.5, arrow: 'end' }),
		aL1: text(440, 110, 'alpha, α', { size: 18, tone: 'error', anchor: 'start' }),
		aL2: text(440, 136, '2 protons + 2 neutrons', { size: 15, tone: 'muted', anchor: 'start' }),
		be: counter(400, cy, { r: 7, tone: 'blue', text: '−' }),
		bArr: segment(cx + 70, cy, 385, cy, { tone: 'blue', width: 2.5, arrow: 'end' }),
		bL1: text(440, cy - 12, 'beta, β', { size: 18, tone: 'blue', anchor: 'start' }),
		bL2: text(440, cy + 14, 'a fast electron', { size: 15, tone: 'muted', anchor: 'start' }),
		...gamma('gm', cx + 65, cy + 40, 400, 335),
		gL1: text(440, 325, 'gamma, γ', { size: 18, tone: 'accent', anchor: 'start' }),
		gL2: text(440, 351, 'a ray of very short-', { size: 15, tone: 'muted', anchor: 'start' }),
		gL3: text(440, 373, 'wavelength light', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 3: the paper test ─────────────────────────────────────────────────
const ROWS: [Kind, number, string][] = [
	['a', 150, 'α'],
	['b', 225, 'β'],
	['g', 300, 'γ']
];

function paperScene(revealed: boolean): Entities {
	const out: Entities = {
		src: rect(30, 120, 70, 210, { tone: 'muted', fill: 0.4 }),
		srcL: text(65, 352, 'source', { size: 15, tone: 'muted' }),
		paper: rect(380, 110, 6, 230, { tone: 'muted', fill: 0.6 }),
		paperL: text(383, 92, 'paper', { size: 16 })
	};
	for (const [k, y, sym] of ROWS) {
		const end = revealed && k !== 'a' ? 720 : 376;
		if (k === 'g') Object.assign(out, gamma(`r${k}`, 100, y, end, y));
		else out[`r${k}`] = segment(100, y, end, y, { tone: TONE[k], width: 3, arrow: 'end' });
		out[`r${k}S`] = text(130, y - 20, sym, { size: 18, tone: TONE[k] });
		if (!revealed) out[`r${k}Q`] = text(560, y, '?', { size: 26, tone: 'unknown' });
	}
	if (revealed) {
		out.stopA = counter(372, 150, { r: 6, tone: 'error' });
		out.stopL = text(470, 150, 'stopped', { size: 16, tone: 'error' });
	}
	return out;
}

// ── Step 4: through three walls ────────────────────────────────────────────
const STOP = { a: 'paper', b: '3 mm aluminium', g: 'lead weakens it' } as const;
const SYM = { a: 'α', b: 'β', g: 'γ' } as const;
const CAPTION = {
	a: 'α: stopped by paper',
	b: 'β: stopped by 3 mm of aluminium',
	g: 'γ: lead only weakens it'
} as const;

function wallScene(k: Kind): Entities {
	const out: Entities = {
		src: rect(30, 190, 70, 70, { tone: 'muted', fill: 0.4 }),
		srcL: text(65, 282, 'source', { size: 15, tone: 'muted' }),
		paper: rect(230, 130, 6, 190, { tone: 'muted', fill: 0.6 }),
		paperL: text(233, 112, 'paper', { size: 16 }),
		alu: rect(390, 130, 12, 190, { tone: 'blue', fill: 0.35 }),
		aluL1: text(396, 92, 'aluminium', { size: 16 }),
		aluL2: text(396, 114, '3 mm', { size: 15, tone: 'muted' }),
		lead: rect(540, 130, 40, 190, { tone: 'ink', fill: 0.7 }),
		leadL1: text(560, 92, 'lead', { size: 16 }),
		leadL2: text(560, 114, 'several cm', { size: 15, tone: 'muted' }),
		kind: text(160, 380, CAPTION[k], {
			size: 18,
			tone: TONE[k],
			anchor: 'start'
		})
	};
	if (k === 'a') out.beam = segment(100, 225, 226, 225, { tone: 'error', width: 3, arrow: 'end' });
	if (k === 'b') out.beam = segment(100, 225, 386, 225, { tone: 'blue', width: 3, arrow: 'end' });
	if (k === 'g') {
		Object.assign(out, gamma('gb', 100, 225, 585, 225), gamma('gw', 585, 225, 740, 225, 0.35));
		out.weak = text(670, 195, 'weaker', { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 5: between charged plates ─────────────────────────────────────────
function curve(f: (x: number) => number, x1: number, x2: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const x = x1 + ((x2 - x1) * i) / 30;
		pts.push(Math.round(x * 10) / 10, Math.round(f(x) * 10) / 10);
	}
	return pts;
}

function platesScene(): Entities {
	// Alpha: y = 225 + 50u², u = (x − 160)/400, then straight on (slope 0.25).
	const alphaY = (x: number) =>
		x <= 560 ? 225 + 50 * ((x - 160) / 400) ** 2 : 275 + 0.25 * (x - 560);
	// Beta: y = 225 − 110u², u = (x − 160)/260; meets the + plate (y 122) at x ≈ 414.
	const betaY = (x: number) => 225 - 110 * ((x - 160) / 260) ** 2;
	return {
		src: rect(30, 195, 70, 60, { tone: 'muted', fill: 0.4 }),
		srcL: text(65, 277, 'source', { size: 15, tone: 'muted' }),
		start: segment(100, 225, 160, 225, { tone: 'ink', width: 3 }),
		plus: segment(160, 120, 560, 120, { tone: 'error', width: 4 }),
		plusL: text(360, 100, '+   +   +   +   +   +   +   +', { size: 18, tone: 'error' }),
		minus: segment(160, 330, 560, 330, { tone: 'blue', width: 4 }),
		minusL: text(360, 352, '−   −   −   −   −   −   −   −', { size: 18, tone: 'blue' }),
		...gamma('gp', 160, 225, 700, 225),
		gL: text(640, 200, 'γ: no charge', { size: 16, tone: 'accent' }),
		aPath: polygon(curve(alphaY, 160, 680), { open: true, tone: 'error', width: 2.5 }),
		aHead: segment(680, alphaY(680), 700, alphaY(700), { tone: 'error', width: 2.5, arrow: 'end' }),
		aL: text(650, 330, 'α: +2e', { size: 16, tone: 'error' }),
		bPath: polygon(curve(betaY, 160, 404), { open: true, tone: 'blue', width: 2.5 }),
		bHead: segment(404, betaY(404), 413, 123, { tone: 'blue', width: 2.5, arrow: 'end' }),
		bL: text(480, 150, 'β: −e', { size: 16, tone: 'blue' }),
		cap: text(360, 405, 'between two charged plates', { size: 15, tone: 'muted' })
	};
}

// ── Step 6: alpha decay ────────────────────────────────────────────────────
function alphaDecayScene(): Entities {
	return {
		eq: text(400, 62, '$^{238}_{92}\\text{U} \\to\\ ^{234}_{90}\\text{Th} + ^{4}_{2}\\text{He}$', {
			size: 34
		}),
		u: counter(130, 220, { r: 52, tone: 'muted', text: 'U' }),
		uL: text(130, 300, 'uranium-238', { size: 17 }),
		arr: segment(195, 220, 255, 220, { width: 2.5, arrow: 'end' }),
		th: counter(320, 220, { r: 50, tone: 'teal', text: 'Th' }),
		thL: text(320, 300, 'thorium-234', { size: 17 }),
		aArr: segment(375, 200, 448, 172, { tone: 'error', width: 2.5, arrow: 'end' }),
		...nucleus('al', 475, 160, 2, 2, 9),
		alL: text(475, 125, 'alpha', { size: 17, tone: 'error' }),
		work: panel(
			470,
			250,
			300,
			['Top: $238 = 234 + 4$', 'Bottom: $92 = 90 + 2$', 'Alpha: $A - 4$, $Z - 2$'],
			{ title: 'Balance', size: 18, highlight: 2 }
		)
	};
}

// ── Step 7: beta decay ─────────────────────────────────────────────────────
function betaDecayScene(revealed: boolean): Entities {
	return {
		eq: text(
			400,
			60,
			revealed
				? '$^{14}_{6}\\text{C} \\to\\ ^{14}_{7}\\text{N} + ^{0}_{-1}\\text{e}$'
				: '$^{14}_{6}\\text{C} \\to\\ ? + ^{0}_{-1}\\text{e}$',
			{ size: 30 }
		),
		...nucleus('c', 150, 220, 6, 8),
		cL: text(150, 290, 'carbon-14', { size: 17 }),
		arr: segment(215, 220, 355, 220, { width: 2.5, arrow: 'end' }),
		...nucleus('p', 430, 220, 7, 7, 11.5, !revealed),
		pL: text(430, 290, revealed ? 'nitrogen-14' : '?', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		bArr: segment(480, 192, 606, 137, { tone: 'blue', width: 2.5, arrow: 'end' }),
		be: counter(620, 130, { r: 7, tone: 'blue', text: '−' }),
		beL: text(650, 100, 'beta (electron)', { size: 16, tone: 'blue' }),
		...(revealed
			? {
					inside: text(
						400,
						375,
						'inside: $^{1}_{0}\\text{n} \\to\\ ^{1}_{1}\\text{p} + ^{0}_{-1}\\text{e}$',
						{ size: 22, tone: 'result' }
					)
				}
			: {})
	};
}

// ── Step 8: ionising power ─────────────────────────────────────────────────
function ionScene(): Entities {
	const out: Entities = {
		tab: table(
			25,
			40,
			[
				['', 'alpha α', 'beta β', 'gamma γ'],
				['What it is', 'helium nucleus', 'fast electron', 'EM wave'],
				['Charge', '$+2e$', '$-e$', '0'],
				['Ionising', 'strong', 'medium', 'weak'],
				['Gets through', 'few cm of air', 'about 1 m of air', 'far: thick lead'],
				['Nucleus change', '$A - 4$, $Z - 2$', '$Z + 1$', 'none']
			],
			{ colW: [160, 195, 195, 195], rowH: 40, header: true, size: 16, highlightRow: 3 }
		),
		aTrack: segment(60, 340, 230, 340, { tone: 'error', width: 3 }),
		aL: text(60, 385, 'alpha: about 150,000 ions', { size: 15, tone: 'error', anchor: 'start' }),
		aL2: text(60, 408, 'in 4 cm of air', { size: 15, tone: 'error', anchor: 'start' }),
		gTrack: segment(440, 340, 760, 340, { tone: 'accent', width: 2 }),
		gL: text(440, 385, 'gamma: a few ions,', { size: 15, tone: 'accent', anchor: 'start' }),
		gL2: text(440, 408, 'far apart', { size: 15, tone: 'accent', anchor: 'start' })
	};
	for (let i = 0; i < 12; i++)
		out[`ia${i}`] = counter(68 + i * 14, i % 2 === 0 ? 326 : 354, { r: 4, tone: 'accent' });
	out.ig0 = counter(520, 326, { r: 4, tone: 'accent' });
	out.ig1 = counter(690, 354, { r: 4, tone: 'accent' });
	return out;
}

const RECAP_RULES = [
	'Unstable nuclei decay by themselves',
	'α: $^{4}_{2}\\text{He}$, $+2e$, stopped by paper',
	'β: $^{0}_{-1}\\text{e}$, $-e$, stopped by 3 mm Al',
	'γ: EM wave, no charge, weakened by lead',
	'Alpha: $A - 4$, $Z - 2$; beta: $Z + 1$',
	'Top and bottom numbers balance'
];

const lesson: LessonInput = {
	id: 'radioactivity',
	title: 'Alpha, beta and gamma',
	summary:
		'In 1896 a rock of uranium blackened a photographic plate shut away in a dark drawer. Something was pouring out of its nuclei, and it came in three kinds.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['isotopes', 'electromagnetic-spectrum'],
	metrics: [
		{ key: 'out', label: 'Radiation' },
		{ key: 'q', label: 'Charge' },
		{ key: 'stop', label: 'Stopped by' },
		{ key: 'change', label: 'Nucleus change' }
	],
	goals: [
		{
			text: 'Name the three kinds of radiation an unstable nucleus gives out, and say what each one is',
			step: 2
		},
		{
			text: 'Compare how far alpha, beta and gamma get through paper, aluminium and lead',
			step: 4
		},
		{ text: 'Use the bending between charged plates to find each one’s charge', step: 5 },
		{
			text: 'Write balanced equations for alpha and beta decay, keeping $A$ and $Z$ in step',
			step: 7
		},
		{ text: 'Link how strongly each kind ionises to how far it travels', step: 8 }
	],
	steps: [
		{
			short: 'A fogged plate',
			chapter: 'problem',
			title: 'What blackened the plate in the dark?',
			body: [
				'In 1896 Henri Becquerel left a lump of uranium on a photographic plate. The plate was wrapped in thick black paper and shut in a dark drawer. When he developed it, there was a <b>dark patch the shape of the uranium</b>.',
				'No light could get through the paper. Something else was coming out of the uranium, all by itself, without sunlight, heat or electricity. <b>What was it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A photographic plate darkens wherever light, or anything else with enough energy, hits it.'
			},
			changes: [
				'+ drawer with uranium on a wrapped plate',
				'+ the developed plate with its dark patch'
			],
			metrics: { out: '?', q: '?', stop: '?', change: '?' },
			scene: { entities: drawerScene() }
		},
		{
			short: 'Three kinds',
			chapter: 'explore',
			title: 'An unstable nucleus throws out radiation',
			body: [
				'Uranium’s nuclei are <b>unstable</b>: they have the wrong mix of protons and neutrons to hold together for ever. Sooner or later each one throws out some <b>radiation</b> and changes. This is called <b>radioactive decay</b>, and a material that does it is <b>radioactive</b>.',
				'There are three kinds, and Ernest Rutherford named them after the first Greek letters. An <b>alpha</b> is a helium nucleus, 2 protons and 2 neutrons. A <b>beta</b> is a fast electron. A <b>gamma ray</b> is electromagnetic radiation with a very short wavelength, shorter than X-rays.'
			],
			callout: {
				kind: 'insight',
				text: 'Nothing outside sets it off. Heating, squeezing or dissolving uranium doesn’t change how it decays: the decay happens deep inside the nucleus.'
			},
			changes: [
				'− drawer and plates',
				'+ an unstable nucleus',
				'+ alpha, beta and gamma leaving it'
			],
			metrics: { out: 'α, β, γ', q: '?', stop: '?', change: '?' },
			scene: { entities: threeKinds(160, 225, false) }
		},
		{
			short: 'The paper test',
			chapter: 'predict',
			title: 'Which one can’t get through paper?',
			body: [
				'Put a single sheet of paper in front of each kind of radiation in turn. One of them is stopped completely. The other two get through as if the paper weren’t there.',
				'Which one does paper stop?'
			],
			revealBody: [
				'<b>Alpha.</b> A sheet of paper, or the dead outer layer of your skin, stops it. Even in air it only gets a few centimetres. Beta and gamma pass through the paper easily.'
			],
			changes: [
				'− the unstable nucleus',
				'+ a source and three beams',
				'+ a sheet of paper',
				'~ (after you answer) alpha stops at the paper'
			],
			metrics: { out: 'α', q: '?', stop: '?', change: '?' },
			predict: {
				question: 'A sheet of paper stops…',
				choices: [
					{ text: 'alpha', correct: true },
					{
						text: 'beta',
						hint: 'Beta electrons are small and fast. Paper hardly slows them; it takes a few millimetres of metal.'
					},
					{
						text: 'gamma',
						hint: 'Gamma rays are like X-rays, which pass through your whole body. Paper barely touches them.'
					},
					{
						text: 'none of them: radiation goes through everything',
						hint: 'Radiation is not all alike. One kind is stopped by something as thin as paper, or even skin.'
					}
				]
			},
			scene: { entities: paperScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: paperScene(true) },
							metrics: { out: 'α', q: '?', stop: 'paper', change: '?' }
						}
					: {}
		},
		{
			short: 'Through the wall',
			chapter: 'explore',
			title: 'Paper, aluminium and lead',
			body: [
				'Use the toggle to send each kind at three walls: paper, 3 mm of aluminium and several centimetres of lead. Alpha stops at the paper. <b>Beta</b> gets through paper but is stopped by a few millimetres of aluminium.',
				'<b>Gamma</b> goes through paper and aluminium. Lead weakens it a lot, but some always gets through. To shield gamma you need thick lead or metres of concrete.'
			],
			callout: {
				kind: 'tip',
				text: 'This is how you tell the three apart with a detector: put paper in the way, then aluminium, and see when the count drops.'
			},
			changes: [
				'− three beams and the paper',
				'+ one beam, chosen by a toggle',
				'+ paper, aluminium and lead'
			],
			metrics: { out: 'α', q: '?', stop: STOP.a, change: '?' },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Radiation',
				value: 'a',
				options: [
					{ value: 'a', label: 'alpha' },
					{ value: 'b', label: 'beta' },
					{ value: 'g', label: 'gamma' }
				]
			},
			scene: { entities: wallScene('a') },
			live: (v) => {
				const k = (['a', 'b', 'g'] as const).find((x) => x === String(v.kind)) ?? 'a';
				return {
					scene: { entities: wallScene(k) },
					metrics: { out: SYM[k], q: '?', stop: STOP[k], change: '?' }
				};
			}
		},
		{
			short: 'Bent by charge',
			chapter: 'insight',
			title: 'Charged plates sort them out',
			body: [
				'Now send all three between two charged plates. <b>Alpha bends towards the negative plate</b>, so it is positive: its charge is $+2e$, from its 2 protons. <b>Beta bends the other way</b>, so it is negative: it is an electron, charge $-e$.',
				'<b>Gamma goes straight on.</b> It has no charge at all, because it is not a particle of matter but a wave of electric and magnetic fields, like light.'
			],
			callout: {
				kind: 'insight',
				text: 'Beta bends much more than alpha. It has half the charge, but an electron is about 7,300 times lighter than an alpha, so the same kind of push turns it far more easily.'
			},
			changes: ['− the three walls', '+ two charged plates', '~ all three beams at once, bending'],
			metrics: { out: 'α, β, γ', q: '+2e, −e, 0', stop: '?', change: '?' },
			scene: { entities: platesScene() }
		},
		{
			short: 'Alpha decay',
			chapter: 'derive',
			title: 'Alpha decay: two places back in the table',
			body: [
				'Uranium-238 decays by throwing out an alpha. It loses 2 protons and 2 neutrons, so what is left has $A = 238 - 4 = 234$ and $Z = 92 - 2 = 90$. Element 90 is <b>thorium</b>.',
				'Write it with the $^{A}_{Z}\\text{X}$ notation from the last lesson, and count: the top numbers add up on both sides, and so do the bottom ones. <b>Nucleons and charge are never lost</b>; they are only shared out differently.'
			],
			callout: {
				kind: 'tip',
				text: 'Smoke alarms hold a speck of americium-241 ($Z = 95$), an alpha source: $^{241}_{95}\\text{Am} \\to\\ ^{237}_{93}\\text{Np} + ^{4}_{2}\\text{He}$. The alphas make the air in a small chamber conduct, and smoke cuts the current.'
			},
			changes: [
				'− plates and beams',
				'+ uranium-238 throwing out an alpha',
				'+ the alpha-decay equation',
				'+ balance panel'
			],
			metrics: { out: 'α', q: '+2e', stop: 'paper', change: 'A − 4, Z − 2' },
			scene: { entities: alphaDecayScene() }
		},
		{
			short: 'Beta decay',
			chapter: 'predict',
			title: 'What does carbon-14 become?',
			body: [
				'Carbon-14 is radioactive: it throws out a <b>beta</b>, a fast electron. An electron is written $^{0}_{-1}\\text{e}$: almost no mass, so $A = 0$, and a charge of $-1$.',
				'What is left behind?'
			],
			revealBody: [
				'<b>Nitrogen-14.</b> Inside the nucleus, a <b>neutron turns into a proton and an electron</b>, and the electron is shot out. The nucleus keeps all 14 nucleons, but now has 7 protons: $Z$ goes up by 1. Check the balance: $14 = 14 + 0$ and $6 = 7 + (-1)$.'
			],
			callout: {
				kind: 'warn',
				text: 'The beta electron is not one of the atom’s own electrons from outside the nucleus. It is made in the nucleus at the moment of decay, which is why the element changes. (A tiny neutral particle, an antineutrino, also leaves; it changes neither $A$ nor $Z$.)'
			},
			changes: [
				'− uranium and thorium',
				'+ carbon-14 throwing out a beta',
				'~ (after you answer) the new nucleus colours in'
			],
			metrics: { out: 'β', q: '−e', stop: STOP.b, change: '?' },
			predict: {
				question: 'After the beta leaves, the nucleus is…',
				choices: [
					{
						text: 'carbon-13: it lost a particle, so its mass number drops',
						hint: 'An electron is 1836 times lighter than a nucleon, and the nucleus still has 14 nucleons. $A$ stays 14.'
					},
					{
						text: 'boron-14: it lost charge, so $Z$ goes down',
						hint: 'It lost a negative charge. Take away $-1$ and what is left is more positive: $6 = Z + (-1)$.'
					},
					{ text: 'nitrogen-14: $Z$ goes up by 1', correct: true },
					{
						text: 'still carbon-14: the electron came from outside the nucleus',
						hint: 'Beta electrons come out of the nucleus itself. Something inside the nucleus has changed.'
					}
				]
			},
			scene: { entities: betaDecayScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: betaDecayScene(true) },
							metrics: { out: 'β', q: '−e', stop: STOP.b, change: 'A same, Z + 1' }
						}
					: {}
		},
		{
			short: 'Ionising power',
			chapter: 'insight',
			title: 'Why alpha stops so soon',
			body: [
				'As radiation passes through matter, it knocks electrons off atoms, leaving them charged. This is called <b>ionising</b>. Each knock costs some energy. An alpha is big, slow and doubly charged, so it ionises a huge number of atoms: one alpha makes about 150,000 ions in 4 cm of air, then it has no energy left.',
				'<b>The strongest ioniser is the least penetrating.</b> Gamma has no charge and ionises only now and then, so it goes a long way. A gamma ray leaves the nucleus with the same $A$ and $Z$; the nucleus only loses some extra energy.'
			],
			callout: {
				kind: 'insight',
				text: 'Ionising is also what makes radiation harmful: knocking electrons off the molecules in your cells can damage them. Alpha is safe outside the body, behind skin, but dangerous if breathed in or swallowed.'
			},
			changes: ['− carbon-14', '+ table comparing alpha, beta and gamma', '+ ion tracks'],
			metrics: { out: 'γ', q: '0', stop: STOP.g, change: 'none' },
			scene: { entities: ionScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Unstable nuclei <b>decay</b> by themselves, throwing out radiation; nothing outside the nucleus starts or stops it.</li><li><b>Alpha</b> = helium nucleus, $^{4}_{2}\\text{He}$, charge $+2e$: stopped by paper or a few cm of air.</li><li><b>Beta</b> = fast electron from the nucleus, $^{0}_{-1}\\text{e}$, charge $-e$: stopped by a few mm of aluminium.</li><li><b>Gamma</b> = very short-wavelength electromagnetic wave, no charge: only weakened by thick lead or concrete.</li><li>Alpha decay: $A - 4$, $Z - 2$. Beta decay: a neutron becomes a proton, so $A$ stays and $Z + 1$. Gamma: no change in $A$ or $Z$.</li><li>The more strongly radiation ionises, the sooner it stops.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can’t say when one nucleus will decay, but you can say exactly how long it takes for half of them to go.'
			},
			changes: ['− table and tracks', '+ the three kinds', '+ recap card'],
			metrics: {
				out: 'α, β, γ',
				q: '+2e, −e, 0',
				stop: 'paper, Al, lead',
				change: 'Z − 2, Z + 1, none'
			},
			scene: {
				entities: {
					...threeKinds(110, 220, true),
					rules: panel(360, 50, 410, RECAP_RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Radium-226 ($^{226}_{88}\\text{Ra}$) gives out an alpha particle. The nucleus left is…',
			choices: [
				{ text: '$^{222}_{88}\\text{X}$' },
				{ text: '$^{226}_{87}\\text{X}$' },
				{ text: '$^{224}_{86}\\text{X}$' },
				{ text: '$^{222}_{86}\\text{X}$', correct: true }
			],
			explain:
				'Alpha decay takes away $^{4}_{2}\\text{He}$: $A = 226 - 4 = 222$ and $Z = 88 - 2 = 86$ (radon).'
		},
		{
			kind: 'number',
			question:
				'Strontium-90 ($Z = 38$) decays by beta emission. What is the atomic number of the new nucleus?',
			answer: 39,
			explain:
				'In beta decay a neutron becomes a proton, so $Z$ goes up by 1: $38 + 1 = 39$ (yttrium-90).'
		},
		{
			kind: 'choice',
			question:
				'A beam of alpha, beta and gamma passes between two charged plates. Which goes straight on?',
			choices: [
				{ text: 'alpha' },
				{ text: 'beta' },
				{ text: 'gamma', correct: true },
				{ text: 'none of them' }
			],
			explain: 'Gamma is an electromagnetic wave with no charge, so the plates do not push it.'
		}
	]
};

export default lesson;
