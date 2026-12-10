import type { Entity, Tone } from '@dfs/engine';
import { axes, circle, plot, polygon, rect, sample, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, what-affects-enzymes.
 * Bromelain (pineapple), papain (papaya) and actinidin (kiwi fruit) are
 * proteases; gelatin is a protein made from collagen. The temperature curve
 * is a schematic example: rate roughly doubles per 10 °C below the optimum
 * (Q10 about 2, for many enzymes), then falls as the enzyme denatures.
 * pH optima of human digestive enzymes: pepsin about 2, salivary amylase
 * about 7, trypsin about 8. Michaelis–Menten curve with Vmax and Km (rate at
 * Km = Vmax / 2). Competitive inhibition: malonate on succinate
 * dehydrogenase (NCERT); Vmax unchanged, more substrate needed. Pure
 * non-competitive: Vmax lowered. Bowls, enzymes and the blanching steps are
 * generic shapes; graphs use axes + plot.
 */

type Entities = Record<string, Entity>;

const shift = (pts: number[], dx: number, dy: number) => pts.map((v, i) => v + (i % 2 ? dy : dx));

/** An enzyme with its active site (a notch) on top; `bent` distorts the site. */
function enzyme(cx: number, cy: number, bent = 0): number[] {
	const b = 14 * bent;
	return shift(
		[
			-100,
			-40,
			-34,
			-40 + b,
			-26 + b,
			-4,
			26 - b,
			-4 + b,
			34,
			-40 + b * 0.5,
			100,
			-40,
			112,
			10,
			90,
			62,
			-90,
			62,
			-112,
			10
		],
		cx,
		cy
	);
}

const SUB = [-24, -6, 24, -6, 32, -40, 32, -62, -32, -62, -32, -40];
const INHIB = [-22, -6, 22, -6, 30, -40, 30, -54, -30, -54, -30, -40];

// ── Step 1 and 4: two bowls of jelly ────────────────────────────────────────
function bowl(id: string, x: number, set: boolean): Entities {
	const pts: number[] = [];
	for (let k = 0; k <= 16; k++) {
		const a = (k / 16) * Math.PI;
		pts.push(x + 130 * Math.cos(a), 200 + 110 * Math.sin(a));
	}
	const top: number[] = [];
	for (let k = 0; k <= 12; k++) {
		const xx = x - 120 + k * 20;
		top.push(xx, set ? 212 : 222 + (k % 2 ? 6 : -6));
	}
	const out: Entities = {
		[`${id}bowl`]: polygon(pts, { tone: 'muted', fill: 0.04 }),
		[`${id}jelly`]: polygon([...top, x + 100, 285, x, 305, x - 100, 285], {
			tone: 'error',
			fill: set ? 0.45 : 0.15,
			dashed: !set
		})
	};
	[-60, 0, 55].forEach((dx, i) => {
		out[`${id}p${i}`] = rect(x + dx - 14, 245 + (i % 2) * 12, 28, 22, { tone: 'given', fill: 0.6 });
	});
	return out;
}

function bowls(answer: boolean): Entities {
	return {
		...bowl('a', 210, false),
		aT: text(210, 120, answer ? 'fresh: bromelain active' : 'fresh pineapple', { size: 18 }),
		aB: text(210, 350, answer ? 'gelatin cut up: no set' : 'jelly stays runny', {
			size: 17,
			tone: 'error'
		}),
		...bowl('b', 590, true),
		bT: text(590, 120, answer ? 'tinned: bromelain denatured' : 'tinned pineapple', { size: 18 }),
		bB: text(590, 350, answer ? 'gelatin intact: jelly sets' : 'jelly sets', { size: 17 }),
		...(answer
			? {
					heat: text(590, 395, 'canning heats the fruit close to boiling', {
						size: 15,
						bold: false
					})
				}
			: { q: text(400, 50, 'same fruit: why the difference?', { size: 19, tone: 'unknown' }) })
	};
}

// ── Step 2: a protease cutting gelatin ──────────────────────────────────────
function gelatin(): Entities {
	const out: Entities = {};
	// Left: long chains crossing into a mesh.
	const mesh = [
		[50, 130, 330, 300],
		[60, 300, 340, 140],
		[40, 210, 350, 220],
		[120, 100, 150, 340],
		[250, 100, 230, 340]
	];
	mesh.forEach(([x1, y1, x2, y2], i) => {
		const pts: number[] = [];
		for (let k = 0; k <= 10; k++) {
			const t = k / 10;
			pts.push(x1! + (x2! - x1!) * t + (k % 2 ? 5 : -5), y1! + (y2! - y1!) * t + (k % 2 ? -5 : 5));
		}
		out[`g${i}`] = polygon(pts, { tone: 'error', open: true, width: 3 });
	});
	out.gL = text(195, 380, 'gelatin chains: a mesh that holds water', { size: 15 });
	// Right: the same chains cut into short pieces.
	const bits = [
		[470, 140, 520, 160],
		[550, 175, 600, 200],
		[630, 215, 690, 240],
		[470, 280, 520, 255],
		[560, 240, 610, 215],
		[660, 170, 710, 150],
		[500, 210, 560, 212],
		[620, 290, 680, 300],
		[700, 260, 740, 230],
		[450, 200, 480, 230]
	];
	bits.forEach(([x1, y1, x2, y2], i) => {
		out[`c${i}`] = segment(x1!, y1!, x2!, y2!, { tone: 'error', width: 3 });
	});
	out.enz1 = circle(600, 130, 18, { tone: 'teal', filled: true });
	out.enz2 = circle(520, 320, 18, { tone: 'teal', filled: true });
	out.enz3 = circle(700, 330, 18, { tone: 'teal', filled: true });
	out.cL = text(600, 380, 'bromelain (teal) cuts them: no mesh', { size: 15, tone: 'teal' });
	out.arrow = segment(370, 220, 425, 220, { arrow: 'end', width: 3 });
	return out;
}

// ── Step 3: temperature (slider) ────────────────────────────────────────────
const TF = { x: 130, y: 90, w: 540, h: 250, xmin: 0, xmax: 70, ymin: 0, ymax: 110 };
const rateT = (T: number) =>
	T <= 40 ? 100 * Math.pow(2, (T - 40) / 10) : Math.max(0, 100 * (1 - ((T - 40) / 20) ** 2));

function tempStep(T: number) {
	const t = Math.max(0, Math.min(70, Math.round(T / 10) * 10));
	const r = rateT(t);
	const px = TF.x + (t / 70) * TF.w;
	const py = TF.y + TF.h - (r / 110) * TF.h;
	const state =
		t < 40 ? 'faster as it warms' : t === 40 ? 'optimum' : t < 60 ? 'denaturing' : 'denatured';
	return {
		scene: {
			entities: {
				ax: axes(TF, {
					xstep: 10,
					ystep: 1000,
					xlabel: 'temperature (°C)',
					ylabel: 'rate of reaction',
					grid: false
				}),
				curve: plot(TF, sample(TF, rateT, 140), { tone: 'accent', width: 3 }),
				dot: circle(px, py, 9, { tone: 'error', filled: true }),
				tL: text(400, 40, `${t} °C: ${state}`, { size: 18, tone: t > 40 ? 'error' : 'ink' }),
				optL: text(TF.x + (40 / 70) * TF.w, TF.y - 8, 'optimum', { size: 15, tone: 'result' })
			}
		},
		metrics: { factor: 'temperature', effect: state }
	};
}

// ── Step 5: pH ──────────────────────────────────────────────────────────────
const PF = { x: 130, y: 100, w: 540, h: 240, xmin: 0, xmax: 12, ymin: 0, ymax: 110 };
function phCurves(): Entities {
	const bell = (opt: number, wid: number) => (p: number) =>
		100 * Math.exp(-(((p - opt) / wid) ** 2));
	const peak = (
		id: string,
		opt: number,
		tone: Tone,
		name: string,
		anchor: 'start' | 'middle' | 'end',
		dx: number,
		y = PF.y - 20
	): Entities => ({
		[`c${id}`]: plot(PF, sample(PF, bell(opt, 1.3), 120), { tone, width: 3 }),
		[`l${id}`]: text(PF.x + (opt / 12) * PF.w + dx, y, name, { size: 15, tone, anchor })
	});
	return {
		ax: axes(PF, { xstep: 2, ystep: 1000, xlabel: 'pH', ylabel: 'rate of reaction', grid: false }),
		...peak('p', 2, 'error', 'pepsin (stomach)', 'start', 42, 160),
		...peak('a', 7, 'blue', 'amylase (saliva)', 'end', -8),
		...peak('t', 8, 'result', 'trypsin (gut)', 'start', 8),
		note: text(400, 412, 'simplified curves; real optima vary a little with conditions', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 6: substrate concentration ─────────────────────────────────────────
const SF = { x: 130, y: 90, w: 540, h: 250, xmin: 0, xmax: 10, ymin: 0, ymax: 110 };
const KM = 1.5;
const mm = (vmax: number, km: number) => (s: number) => (vmax * s) / (km + s);
const sy = (v: number) => SF.y + SF.h - (v / 110) * SF.h;
const sx = (s: number) => SF.x + (s / 10) * SF.w;

function substrate(): Entities {
	return {
		ax: axes(SF, {
			xstep: 100,
			ystep: 1000,
			xlabel: 'substrate concentration',
			ylabel: 'rate of reaction',
			grid: false
		}),
		curve: plot(SF, sample(SF, mm(100, KM), 140), { tone: 'accent', width: 3 }),
		vmax: segment(SF.x, sy(100), SF.x + SF.w, sy(100), { dashed: true, tone: 'muted', width: 2 }),
		vmaxL: text(SF.x + SF.w - 10, sy(100) - 18, 'Vmax: every active site busy', {
			size: 15,
			anchor: 'end'
		}),
		half: segment(SF.x, sy(50), sx(KM), sy(50), { dashed: true, tone: 'unknown', width: 2 }),
		km: segment(sx(KM), sy(50), sx(KM), sy(0), { dashed: true, tone: 'unknown', width: 2 }),
		kmL: text(sx(KM) + 10, sy(0) - 20, 'Km', { size: 16, tone: 'unknown', anchor: 'start' }),
		halfL: text(SF.x + 10, sy(50) - 16, '½ Vmax', { size: 15, tone: 'unknown', anchor: 'start' }),
		riseL: text(sx(3.2), sy(40), 'more substrate: faster', {
			size: 15,
			anchor: 'start',
			bold: false
		})
	};
}

// ── Steps 7–8: inhibitors ───────────────────────────────────────────────────
function competitive(): Entities {
	return {
		enz: polygon(enzyme(250, 270), { tone: 'teal', fill: 0.3 }),
		inh: polygon(shift(INHIB, 250, 270), { tone: 'error', fill: 0.45 }),
		inhL: text(250, 150, 'inhibitor in the active site', { size: 16, tone: 'error' }),
		sub: polygon(shift(SUB, 430, 170), { tone: 'given', fill: 0.5 }),
		subL: text(430, 85, 'substrate: shut out', { size: 16, tone: 'given' }),
		ex: text(600, 240, 'NCERT example:', { size: 16 }),
		ex1: text(600, 270, 'succinate dehydrogenase', { size: 15, bold: false }),
		ex2: text(600, 300, 'substrate: succinate', { size: 15, tone: 'given' }),
		ex3: text(600, 330, 'inhibitor: malonate', { size: 15, tone: 'error' }),
		ex4: text(600, 360, '(a very similar shape)', { size: 15, bold: false })
	};
}

function nonCompetitive(): Entities {
	return {
		enz: polygon(enzyme(250, 270, 1), { tone: 'teal', fill: 0.3 }),
		inh: circle(250, 352, 20, { tone: 'error', filled: true }),
		inhL: text(250, 400, 'inhibitor binds elsewhere', { size: 16, tone: 'error' }),
		sub: polygon(shift(SUB, 430, 170), { tone: 'given', fill: 0.5 }),
		subL: text(430, 85, 'substrate no longer fits', { size: 16, tone: 'given' }),
		siteL: text(250, 190, 'active site bent out of shape', { size: 16, tone: 'teal' }),
		ex: text(610, 260, 'more substrate', { size: 16 }),
		ex1: text(610, 290, 'does not help', { size: 16 })
	};
}

// ── Step 9: telling them apart ──────────────────────────────────────────────
function compare(): Entities {
	return {
		ax: axes(SF, {
			xstep: 100,
			ystep: 1000,
			xlabel: 'substrate concentration',
			ylabel: 'rate of reaction',
			grid: false
		}),
		n: plot(SF, sample(SF, mm(100, KM), 140), { tone: 'accent', width: 3 }),
		c: plot(SF, sample(SF, mm(100, KM * 4), 140), { tone: 'blue', width: 3, dashed: true }),
		nc: plot(SF, sample(SF, mm(55, KM), 140), { tone: 'error', width: 3 }),
		nL: text(sx(9.8), sy(87) - 18, 'no inhibitor', { size: 15, tone: 'accent', anchor: 'end' }),
		cL: text(sx(9.8), 178, 'competitive: slower, same Vmax in the end', {
			size: 15,
			tone: 'blue',
			anchor: 'end'
		}),
		ncL: text(sx(9.8), 262, 'non-competitive: lower Vmax', {
			size: 15,
			tone: 'error',
			anchor: 'end'
		})
	};
}

// ── Step 10: blanching ──────────────────────────────────────────────────────
function blanching(): Entities {
	const box = (id: string, x: number, tone: Tone, t1: string, t2: string): Entities => ({
		[`${id}b`]: rect(x - 95, 150, 190, 130, { tone, fill: 0.15 }),
		[`${id}t1`]: text(x, 195, t1, { size: 17, tone }),
		[`${id}t2`]: text(x, 235, t2, { size: 15, bold: false })
	});
	return {
		...box('a', 145, 'error', 'boiling water', 'a minute or two'),
		...box('b', 400, 'blue', 'ice water', 'stops the cooking'),
		...box('c', 655, 'teal', 'freezer', 'kept for months'),
		a1: segment(245, 215, 300, 215, { arrow: 'end', width: 3 }),
		a2: segment(500, 215, 555, 215, { arrow: 'end', width: 3 }),
		top: text(400, 90, 'blanching peas, beans or spinach before freezing', { size: 17 }),
		why: text(400, 330, 'heat denatures the enzymes that would slowly spoil', { size: 15 }),
		why2: text(400, 355, 'colour, flavour and texture in the freezer', { size: 15 })
	};
}

const DONE = {
	factor: 'temperature, pH, substrate, inhibitors',
	effect: 'shape of the active site'
};

const lesson: LessonInput = {
	id: 'what-affects-enzymes',
	title: 'Heat, acid and enzyme blockers',
	summary:
		'Fresh pineapple stops jelly setting; tinned pineapple doesn’t. Follow how temperature, pH, the amount of substrate and inhibitor molecules speed an enzyme up, slow it down, or stop it for good.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['enzymes'],
	metrics: [
		{ key: 'factor', label: 'Factor' },
		{ key: 'effect', label: 'Effect' }
	],
	goals: [
		{ text: 'Explain why rate rises then falls with temperature', step: 3 },
		{ text: 'Explain why fresh pineapple stops jelly setting', step: 4 },
		{ text: 'Describe the effect of pH on enzyme activity', step: 5 },
		{ text: 'Interpret a rate against substrate concentration graph (Vmax, Km)', step: 6 },
		{ text: 'Compare competitive and non-competitive inhibition', step: 9 },
		{ text: 'Explain why vegetables are blanched before freezing', step: 10 }
	],
	steps: [
		{
			short: 'Pineapple jelly',
			chapter: 'problem',
			title: 'Fresh pineapple ruins jelly',
			body: [
				'Stir pieces of fresh pineapple into warm jelly and put it in the fridge. Hours later it is still runny. Use tinned pineapple instead and the jelly sets firm.',
				'It is the same fruit. <b>What does the tin change?</b>'
			],
			changes: ['+ jelly with fresh pineapple, runny', '+ jelly with tinned pineapple, set'],
			metrics: { factor: '?', effect: '?' },
			scene: { entities: bowls(false) }
		},
		{
			short: 'A protease',
			chapter: 'explore',
			title: 'Pineapple contains a protein cutter',
			body: [
				'Jelly sets because <b>gelatin</b>, a protein made from animal collagen, forms a tangled mesh of long chains that traps water.',
				'Pineapple contains <b>bromelain</b>, a <b>protease</b>: an enzyme that breaks peptide bonds. It cuts the gelatin chains into short pieces, and short pieces cannot form a mesh. Papaya has a similar enzyme, <b>papain</b>, and kiwi fruit has <b>actinidin</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Papain and bromelain are sold as meat tenderisers: they break down some of the protein that makes meat tough.'
			},
			changes: ['− the bowls', '+ gelatin chains in a mesh', '+ bromelain cutting them up'],
			metrics: { factor: '?', effect: 'gelatin cut up' },
			scene: { entities: gelatin() }
		},
		{
			short: 'Temperature',
			chapter: 'explore',
			title: 'Faster, faster, then broken',
			body: [
				'Drag the slider. As it warms, molecules move faster and collide more often, so the rate rises; for many enzymes it roughly doubles for every 10 °C. At the <b>optimum temperature</b> the rate is highest.',
				'Above it, the extra vibration breaks the weak bonds holding the enzyme’s shape. The active site changes shape and the enzyme is <b>denatured</b>; the rate falls fast. This example peaks near 40 °C; enzymes from hot-spring bacteria peak above 70 °C.'
			],
			callout: {
				kind: 'warn',
				text: 'Cold does not denature most enzymes; it only slows them down. Warm them again and they work. Heat damage is usually permanent.'
			},
			changes: ['− the gelatin', '+ a graph of rate against temperature', '+ slider: temperature'],
			metrics: tempStep(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (°C)', min: 0, max: 70, step: 10, value: 20 }]
			},
			scene: tempStep(20).scene,
			live: (v) => tempStep(Number(v.T) || 0)
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Canning cooks the enzyme',
			body: [
				'To keep tinned fruit from spoiling, it is heated close to boiling point when it is canned. That is far above bromelain’s optimum, so the enzyme is <b>denatured</b> and can no longer cut gelatin.',
				'Fresh pineapple’s bromelain is still active, and the fridge only slows it. Cook fresh pineapple for a few minutes before adding it and the jelly sets.'
			],
			changes: ['− the graph', '+ the two bowls, explained'],
			metrics: { factor: 'temperature', effect: 'bromelain denatured by heat' },
			scene: { entities: bowls(true) }
		},
		{
			short: 'pH',
			chapter: 'explore',
			title: 'Each enzyme has a favourite pH',
			body: [
				'Acid and alkali change the charges on the amino acids in the active site, so the substrate binds less well. Far from its <b>optimum pH</b>, an enzyme can be denatured.',
				'Enzymes are suited to where they work. Pepsin in your acidic stomach works best near pH 2; amylase in saliva near pH 7; trypsin in the gut near pH 8. (Human digestion is taught in Zoology.)'
			],
			changes: ['− the bowls', '+ rate against pH for three enzymes'],
			metrics: { factor: 'pH', effect: 'charges in the active site' },
			scene: { entities: phCurves() }
		},
		{
			short: 'More substrate',
			chapter: 'explore',
			title: 'More substrate helps, up to a point',
			body: [
				'With few substrate molecules, many active sites stand empty, so adding substrate speeds things up. Eventually every active site is busy all the time; adding more cannot help. The rate levels off at its maximum, <b>Vmax</b>.',
				'The substrate concentration that gives half of Vmax is called <b>Km</b>. A low Km means the enzyme grabs its substrate even when there is little of it. (Km is needed for A Level, not NCERT.)'
			],
			changes: [
				'− the pH curves',
				'+ rate against substrate concentration',
				'+ Vmax and Km marked'
			],
			metrics: { factor: 'substrate', effect: 'levels off at Vmax' },
			scene: { entities: substrate() }
		},
		{
			short: 'Competitive',
			chapter: 'explore',
			title: 'A look-alike blocks the site',
			body: [
				'Some molecules look so like the substrate that they sit in the active site, without reacting. While one is there, the real substrate cannot get in. This is <b>competitive inhibition</b>.',
				'NCERT’s example: <b>malonate</b> closely resembles <b>succinate</b>, the substrate of the enzyme succinate dehydrogenase, and blocks it. Add plenty of substrate and it out-competes the inhibitor.'
			],
			changes: [
				'− the graph',
				'+ an enzyme with an inhibitor in its active site',
				'+ the substrate, shut out'
			],
			metrics: { factor: 'competitive inhibitor', effect: 'site occupied' },
			scene: { entities: competitive() }
		},
		{
			short: 'Non-competitive',
			chapter: 'explore',
			title: 'A blocker that binds elsewhere',
			body: [
				'A <b>non-competitive inhibitor</b> binds to another part of the enzyme, away from the active site. This changes the enzyme’s shape, so the active site no longer fits the substrate properly.',
				'Because the inhibitor is not competing for the site, adding more substrate does not overcome it.'
			],
			changes: [
				'~ the inhibitor moves to another part of the enzyme',
				'~ the active site bends out of shape'
			],
			metrics: { factor: 'non-competitive inhibitor', effect: 'site distorted' },
			scene: { entities: nonCompetitive() }
		},
		{
			short: 'Tell them apart',
			chapter: 'prove',
			title: 'How we know which kind it is',
			body: [
				'Measure the rate at many substrate concentrations, with and without the inhibitor. With a <b>competitive</b> inhibitor, the curve rises more slowly but reaches the same Vmax at high substrate. With a <b>non-competitive</b> inhibitor, Vmax itself is lower.',
				'Many weedkillers and medicines work by inhibiting one particular enzyme, and curves like these help show how each one acts.'
			],
			changes: [
				'− the enzyme drawing',
				'+ three curves: no inhibitor, competitive, non-competitive'
			],
			metrics: { factor: 'inhibitors', effect: 'same Vmax or lower Vmax' },
			scene: { entities: compare() }
		},
		{
			short: 'Blanching',
			chapter: 'technique',
			title: 'Why frozen peas are blanched first',
			body: [
				'Freezing slows enzymes but does not stop them completely. Over months in the freezer, enzymes in raw vegetables slowly spoil their colour, flavour and texture.',
				'So peas, beans and spinach are <b>blanched</b> first: dipped in boiling water or steam for a minute or two, then cooled quickly in ice water. The short burst of heat denatures the enzymes without cooking the vegetables through.'
			],
			changes: ['− the graph', '+ boiling water, ice water, freezer'],
			metrics: DONE,
			scene: { entities: blanching() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Rate rises with temperature up to an <b>optimum</b>; above it the enzyme is <b>denatured</b>.</li><li>Each enzyme has an <b>optimum pH</b>; far from it, the active site changes.</li><li>More substrate raises the rate until it levels off at <b>Vmax</b>; <b>Km</b> is the concentration giving half Vmax.</li><li><b>Competitive inhibitors</b> occupy the active site (malonate and succinate dehydrogenase); more substrate overcomes them.</li><li><b>Non-competitive inhibitors</b> bind elsewhere and lower Vmax.</li><li>Canning heat denatures bromelain, so tinned pineapple lets jelly set.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the cell membrane, and what hot water does to a beetroot.'
			},
			changes: ['− the blanching steps', '+ the temperature curve'],
			metrics: DONE,
			scene: tempStep(40).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Kiwi fruit, like fresh pineapple, stops jelly from setting. What would you predict about cooked kiwi?',
			choices: [
				{ text: 'It stops jelly setting even more' },
				{ text: 'Its protein-cutting enzyme is denatured, so the jelly sets', correct: true },
				{ text: 'It makes the jelly set faster than usual' }
			],
			explain: 'Heat denatures actinidin just as canning denatures bromelain.'
		},
		{
			kind: 'choice',
			question: 'An enzyme works slowly at 5 °C. What happens if you warm it to its optimum?',
			choices: [
				{ text: 'Nothing: the cold has permanently denatured it' },
				{ text: 'It works faster, because cold only slowed it', correct: true },
				{ text: 'It works more slowly than at 5 °C' },
				{ text: 'It turns into a different enzyme' }
			],
			explain: 'Low temperature slows molecules down but does not usually destroy the active site.'
		},
		{
			kind: 'choice',
			question:
				'Adding a lot more substrate restores the full rate of an inhibited enzyme. What kind of inhibitor is it most likely to be?',
			choices: [
				{ text: 'A non-competitive inhibitor' },
				{ text: 'A denaturing chemical' },
				{ text: 'A competitive inhibitor', correct: true }
			],
			explain:
				'Plenty of substrate out-competes an inhibitor that occupies the active site, so Vmax is reached again.'
		},
		{
			kind: 'choice',
			question: 'Why does the rate stop rising at high substrate concentration?',
			choices: [
				{ text: 'The substrate starts to denature the enzyme' },
				{ text: 'The products block the enzyme' },
				{ text: 'The substrate stops moving' },
				{ text: 'Every active site is already busy all the time', correct: true }
			],
			explain:
				'Once all active sites are occupied, the rate is limited by the number of enzyme molecules: Vmax.'
		}
	]
};

export default lesson;
