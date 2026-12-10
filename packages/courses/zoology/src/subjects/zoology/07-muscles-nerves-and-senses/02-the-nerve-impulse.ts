import type { Entity } from '@dfs/engine';
import { neuron } from '@dfs/kit-bio-2d';
import { arc, circle, panel, plot, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 07, `the-nerve-impulse`.
 * Facts: NCERT Class 11 ch. 21 (resting membrane: more permeable to K⁺,
 * nearly impermeable to Na⁺; Na⁺/K⁺ pump 3 Na⁺ out for 2 K⁺ in; stimulus
 * opens the membrane to Na⁺, polarity reverses; then K⁺ leaves). Numbers as
 * Campbell Biology gives for a typical neuron: resting about −70 mV,
 * threshold about −55 mV, peak roughly +30 to +40 mV, a brief undershoot.
 * Conduction speed from Guyton & Hall: about 0.25 m/s in small unmyelinated
 * fibres up to about 100 m/s in large myelinated ones. Local anaesthetics
 * such as lidocaine block voltage-gated Na⁺ channels; so does tetrodotoxin
 * from pufferfish.
 *
 * The membrane patch with its ions and channels, the voltage trace and the
 * axon tube with travelling charges are built from generic shapes here (the
 * bio kit's neuron is used for steps 1 and 9).
 */

type Entities = Record<string, Entity>;

const NA = 'given' as const;
const K = 'unknown' as const;

// ── The membrane patch (steps 2–5, 9) ──────────────────────────────────────
type PatchState = 'rest' | 'pump' | 'depol' | 'repol' | 'blocked';

const NA_REST: [number, number][] = [
	[130, 135],
	[180, 95],
	[70, 95],
	[235, 135],
	[290, 95],
	[330, 140],
	[60, 255],
	[360, 315]
];
const NA_IN: [number, number][] = [
	[120, 250],
	[170, 250],
	[135, 295],
	[190, 285]
];
const K_REST: [number, number][] = [
	[270, 255],
	[330, 255],
	[290, 305],
	[60, 305],
	[225, 310],
	[380, 285],
	[240, 85],
	[95, 140]
];
const K_OUT: [number, number][] = [
	[275, 150],
	[320, 118],
	[200, 130]
];

function patch(state: PatchState): Entities {
	const out: Entities = {
		outT: text(40, 62, 'outside the axon', { size: 15, anchor: 'start', tone: 'muted' }),
		inT: text(40, 345, 'inside the axon', { size: 15, anchor: 'start', tone: 'muted' }),
		mem: rect(40, 182, 360, 26, { tone: 'teal', fill: 0.3, width: 1.5 })
	};
	const naOpen = state === 'depol';
	const kOpen = state === 'repol';
	// Na⁺ channel at x 150, K⁺ channel at x 290: two halves that part when open
	const g = (open: boolean) => (open ? 9 : 0);
	out.naL = rect(136 - g(naOpen), 180, 14, 30, { tone: NA, fill: 0.7, width: 1.5 });
	out.naR = rect(150 + g(naOpen), 180, 14, 30, { tone: NA, fill: 0.7, width: 1.5 });
	out.kL = rect(276 - g(kOpen), 180, 14, 30, { tone: K, fill: 0.6, width: 1.5 });
	out.kR = rect(290 + g(kOpen), 180, 14, 30, { tone: K, fill: 0.6, width: 1.5 });
	if (state === 'blocked') out.drug = circle(150, 195, 11, { tone: 'error', filled: true });
	if (state === 'pump' || state === 'repol') {
		out.pump = rect(355, 176, 34, 38, { tone: 'accent', fill: 0.5, width: 2 });
		out.pT = text(372, 248, 'pump', { size: 14, tone: 'accent' });
	}
	const reversed = state === 'depol';
	for (let i = 0; i < 7; i++) {
		const x = 62 + i * 46;
		out[`co${i}`] = text(x, 170, reversed ? '−' : '+', {
			size: 17,
			tone: reversed ? 'blue' : 'error'
		});
		out[`ci${i}`] = text(x, 224, reversed ? '+' : '−', {
			size: 17,
			tone: reversed ? 'error' : 'blue'
		});
	}
	NA_REST.forEach(([x, y], i) => {
		const moved = (state === 'depol' || state === 'repol') && i < 4;
		const [px, py] = moved ? NA_IN[i]! : [x, y];
		out[`na${i}`] = text(px, py, 'Na⁺', { size: 16, tone: NA });
	});
	K_REST.forEach(([x, y], i) => {
		const moved = state === 'repol' && i < 3;
		const [px, py] = moved ? K_OUT[i]! : [x, y];
		out[`k${i}`] = text(px, py, 'K⁺', { size: 16, tone: K });
	});
	if (state === 'pump') {
		out.pa = segment(362, 170, 362, 120, { arrow: 'end', width: 2.5, tone: NA });
		out.paT = text(362, 108, '3 Na⁺ out', { size: 14, tone: NA });
		out.pb = segment(392, 118, 392, 168, { arrow: 'end', width: 2.5, tone: K });
		out.pbT = text(300, 345, '2 K⁺ in · uses ATP', { size: 14, tone: K, anchor: 'start' });
	}
	if (state === 'depol')
		out.flow = segment(150, 150, 150, 240, { arrow: 'end', width: 3, tone: NA });
	if (state === 'repol')
		out.flow = segment(290, 240, 290, 150, { arrow: 'end', width: 3, tone: K });
	if (state === 'blocked') {
		out.flow = segment(150, 150, 150, 168, { width: 3, tone: NA });
		out.bT = text(40, 380, 'anaesthetic plugs the Na⁺ channel', {
			size: 15,
			anchor: 'start',
			tone: 'error'
		});
	}
	return out;
}

// ── The voltage trace ──────────────────────────────────────────────────────
const F: Frame = { x: 480, y: 80, w: 280, h: 240, xmin: 0, xmax: 5, ymin: -90, ymax: 45 };
const vy = (v: number) => F.y + F.h - ((v - F.ymin) / (F.ymax - F.ymin)) * F.h;

/** One action potential starting at time s (ms). */
function spike(t: number, s: number, peak = 35): number {
	const u = t - s;
	if (u < 0) return -70;
	if (u < 0.3) return -70 + 50 * u; // stimulus nudges it to −55
	if (u < 0.8) return -55 + ((peak + 55) * (u - 0.3)) / 0.5;
	if (u < 1.6) return peak - ((peak + 80) * (u - 0.8)) / 0.8;
	if (u < 3.2) return -80 + (10 * (u - 1.6)) / 1.6;
	return -70;
}

function trace(fn: (t: number) => number, upto = 5, n = 100): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const t = Math.min((5 * i) / n, upto);
		pts.push(t, fn(t));
	}
	return pts;
}

function graph(fn: (t: number) => number, upto: number, threshold = false): Entities {
	const out: Entities = {
		gy: segment(F.x, F.y - 10, F.x, F.y + F.h, { width: 2, tone: 'ink' }),
		gx: segment(F.x, F.y + F.h, F.x + F.w, F.y + F.h, { width: 2, tone: 'ink' }),
		gt: text(F.x, F.y - 25, 'voltage inside (mV)', { size: 15, anchor: 'start' }),
		gtx: text(F.x + F.w / 2, F.y + F.h + 40, 'time: about 5 ms shown', { size: 15, bold: false }),
		g30: text(F.x - 8, vy(30), '+30', { size: 14, anchor: 'end' }),
		g0: text(F.x - 8, vy(0), '0', { size: 14, anchor: 'end' }),
		g70: text(F.x - 8, vy(-70), '−70', { size: 14, anchor: 'end' }),
		rest: segment(F.x, vy(-70), F.x + F.w, vy(-70), { width: 1.2, tone: 'muted', dashed: true }),
		zero: segment(F.x, vy(0), F.x + F.w, vy(0), { width: 1, tone: 'muted', dashed: true }),
		v: plot(F, trace(fn, upto), { tone: 'accent', width: 3 })
	};
	if (threshold) {
		out.th = segment(F.x, vy(-55), F.x + F.w, vy(-55), { width: 1.5, tone: 'error', dashed: true });
		out.g55 = text(F.x - 8, vy(-55) - 4, '−55', { size: 14, anchor: 'end', tone: 'error' });
		out.thT = text(F.x + F.w, vy(-55) - 12, 'threshold', {
			size: 14,
			anchor: 'end',
			tone: 'error'
		});
	}
	return out;
}

const one = (t: number) => spike(t, 1);

// ── Step 1 and 9: tooth to brain ───────────────────────────────────────────
function toothNerve(blocked: boolean): Entities {
	return {
		n: neuron(400, 215, 'sensory', { impulse: blocked ? 0.62 : 0.4, arrow: true }),
		zone: rect(450, 120, 80, 150, { tone: 'blue', fill: 0.12, width: 1.5, dashed: true }),
		zT: text(490, 100, 'numbed stretch', { size: 15, tone: 'blue' }),
		from: text(120, 320, 'from the tooth', { size: 16 }),
		to: text(660, 320, 'to the brain', { size: 16 }),
		q: blocked
			? text(580, 215, '✕', { size: 30, tone: 'error' })
			: text(580, 170, '?', { size: 40, tone: 'unknown' }),
		note: text(
			400,
			390,
			blocked
				? 'The impulse cannot regenerate here, so it dies out.'
				: 'A pain impulse sets off along the nerve…',
			{
				size: 17
			}
		)
	};
}

// ── Step 6: all or none ────────────────────────────────────────────────────
function allOrNone(strength: number) {
	const s = Math.max(0, Math.min(100, strength));
	const fired = s >= 50;
	const count = s >= 100 ? 3 : s >= 75 ? 2 : fired ? 1 : 0;
	const starts = [0.4, 1.9, 3.4].slice(0, count);
	const fn = (t: number) => {
		if (!fired) {
			const u = t - 0.4;
			const top = -70 + 0.28 * s; // stays below −55
			if (u < 0) return -70;
			if (u < 0.4) return -70 + ((top + 70) * u) / 0.4;
			if (u < 1.4) return top - ((top + 70) * (u - 0.4)) / 1;
			return -70;
		}
		const last = starts.filter((st) => st <= t).pop();
		return last === undefined ? -70 : spike(t, last);
	};
	const out: Entities = {
		...graph(fn, 5, true),
		p: panel(
			40,
			90,
			380,
			[
				`Stimulus strength: ${s} %`,
				fired ? 'Threshold reached: full impulse' : 'Below threshold: a blip that fades',
				fired ? `Impulses in 5 ms: ${count}` : 'Impulses: none',
				'Every impulse is the same height'
			],
			{ title: 'All or none', size: 16, highlight: fired ? 2 : 1 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { mv: fired ? 'peak about +35 mV' : 'stays below −55 mV', speed: '?' }
	};
}

// ── Steps 7–8: the travelling wave ─────────────────────────────────────────
const COLS = 14;
const colX = (i: number) => 80 + i * 49;

function tube(pos: number, myelin: boolean): Entities {
	const out: Entities = {
		top: rect(55, 168, 690, 8, { tone: 'given', fill: 0.4, width: 1 }),
		bot: rect(55, 254, 690, 8, { tone: 'given', fill: 0.4, width: 1 }),
		tl: text(55, 60, myelin ? 'a myelinated axon' : 'an unmyelinated axon', {
			size: 16,
			anchor: 'start'
		})
	};
	const nodes = [1, 4, 7, 10, 13];
	if (myelin)
		for (let j = 0; j < 4; j++) {
			const x0 = colX(nodes[j]!) + 14;
			const x1 = colX(nodes[j + 1]!) - 14;
			out[`mt${j}`] = rect(x0, 150, x1 - x0, 26, { tone: 'teal', fill: 0.45, width: 1.5 });
			out[`mb${j}`] = rect(x0, 254, x1 - x0, 26, { tone: 'teal', fill: 0.45, width: 1.5 });
		}
	for (let i = 0; i < COLS; i++) {
		const x = colX(i);
		const at = myelin ? i === pos : i === pos || i === pos + 1;
		const behind = !myelin && (i === pos - 1 || i === pos - 2);
		const hidden = myelin && !nodes.includes(i);
		if (hidden) continue;
		const outside = at ? '−' : '+';
		const inside = at ? '+' : '−';
		const ot = at ? 'blue' : behind ? 'muted' : 'error';
		const it = at ? 'error' : behind ? 'muted' : 'blue';
		out[`a${i}`] = text(x, myelin ? 140 : 155, outside, { size: 17, tone: ot });
		out[`b${i}`] = text(x, 192, inside, { size: 17, tone: it });
		out[`c${i}`] = text(x, 238, inside, { size: 17, tone: it });
		out[`d${i}`] = text(x, myelin ? 295 : 278, outside, { size: 17, tone: ot });
	}
	const px = colX(pos) + (myelin ? 0 : 24);
	out.im = rect(px - (myelin ? 16 : 40), 182, myelin ? 32 : 80, 66, {
		tone: 'accent',
		fill: 0.18,
		width: 0
	});
	const lx = Math.max(130, Math.min(670, px));
	out.imT = text(lx, 335, myelin ? 'impulse at a node' : 'impulse: Na⁺ rushing in', {
		size: 16,
		tone: 'accent'
	});
	if (!myelin) {
		if (pos >= 2)
			out.refT = text(Math.max(110, colX(pos - 2) + 24), 365, '↑ recovering: cannot fire yet', {
				size: 15,
				tone: 'muted',
				bold: false
			});
		out.ahead = segment(px + 40, 215, Math.min(px + 95, 760), 215, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent'
		});
	} else {
		const from = colX(pos);
		const to = colX(Math.min(13, pos + 3));
		out.jump = arc((from + to) / 2, 122, (to - from) / 2, 180, 0, { tone: 'accent', arrow: true });
		out.jumpT = text(400, 395, 'the impulse jumps from node to node', { size: 16, tone: 'accent' });
	}
	return out;
}

function travel(p: number) {
	const pos = Math.max(0, Math.min(11, Math.round(p)));
	return {
		scene: { entities: tube(pos, false) },
		metrics: { mv: 'about +35 mV at the impulse', speed: '?' }
	};
}

// ── Step 10: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...graph(one, 5, true),
		d1: text(470, 400, 'Na⁺ in: up', { size: 15, tone: NA, anchor: 'start' }),
		d2: text(620, 400, 'K⁺ out: down', { size: 15, tone: K, anchor: 'start' }),
		p: panel(
			40,
			90,
			380,
			[
				'Rest: −70 mV, pump keeps it',
				'Threshold: −55 mV',
				'Na⁺ rushes in: up to +35',
				'K⁺ flows out: back down',
				'Myelin: jumps node to node'
			],
			{
				title: 'The impulse',
				size: 16
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'the-nerve-impulse',
	title: 'The nerve impulse: a travelling wave of charge',
	summary:
		'How does a dentist’s injection stop you feeling pain? Follow the ions across a nerve membrane: a charged resting state, a rush of sodium, and a wave that runs along the axon.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['nerves-and-signals', 'muscle-and-nervous-tissue'],
	metrics: [
		{ key: 'mv', label: 'Inside the axon' },
		{ key: 'speed', label: 'Speed' }
	],
	goals: [
		{ text: 'Explain why a resting axon is negative inside and how the pump keeps it so', step: 3 },
		{ text: 'Describe depolarisation and repolarisation in terms of Na⁺ and K⁺', step: 5 },
		{ text: 'Explain the threshold and the all-or-none rule', step: 6 },
		{ text: 'Explain why myelin speeds conduction and how local anaesthetics work', step: 9 }
	],
	steps: [
		{
			short: 'The numb tooth',
			chapter: 'problem',
			title: 'How does an injection stop the pain?',
			body: [
				'A dentist injects a little anaesthetic near a tooth. Minutes later they drill, and you feel pressure but no pain. Nothing is wrong with your brain, and the nerve is still connected.',
				'So the pain signal sets off from the tooth and somehow never arrives. To see how, you need to know <b>what a nerve impulse actually is</b>.'
			],
			changes: [
				'+ a sensory neuron from tooth to brain',
				'+ a numbed stretch of the nerve, with a “?”'
			],
			metrics: { mv: '?', speed: '?' },
			scene: { entities: toothNerve(false) }
		},
		{
			short: 'A charged membrane',
			chapter: 'explore',
			title: 'A resting axon is negative inside',
			body: [
				'Zoom in on a small patch of the axon’s membrane. Outside there are many sodium ions (<b>Na⁺</b>); inside there are many potassium ions (<b>K⁺</b>) and large negatively charged proteins that cannot leave.',
				'At rest the membrane lets K⁺ leak out fairly easily but lets in almost no Na⁺. The result: the inside sits at about <b>−70 mV</b> compared with the outside. This is the <b>resting potential</b>; the membrane is said to be <b>polarised</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'mV means millivolt, a thousandth of a volt. A torch cell gives 1.5 V, about 20 times more, but across a membrane only a few billionths of a metre thick.'
			},
			changes: [
				'− neuron',
				'+ a patch of membrane with Na⁺ and K⁺',
				'+ a voltage graph, flat at −70 mV'
			],
			metrics: { mv: '−70 mV', speed: '?' },
			scene: { entities: { ...patch('rest'), ...graph(() => -70, 5) } }
		},
		{
			short: 'The pump',
			chapter: 'derive',
			title: 'A pump keeps the ions apart',
			body: [
				'Ions keep leaking, so something must restore the imbalance. A protein in the membrane, the <b>sodium–potassium pump</b>, carries <b>3 Na⁺ out for every 2 K⁺ in</b>, using energy from ATP.',
				'Because it moves more positive charge out than in, the pump also helps keep the inside negative. Your neurons spend a large share of their energy running these pumps.'
			],
			changes: ['+ a Na⁺/K⁺ pump in the membrane', '+ arrows: 3 Na⁺ out, 2 K⁺ in'],
			metrics: { mv: '−70 mV', speed: '?' },
			scene: { entities: { ...patch('pump'), ...graph(() => -70, 5) } }
		},
		{
			short: 'Na⁺ rushes in',
			chapter: 'explore',
			title: 'Sodium gates open: the charge flips',
			body: [
				'A stimulus nudges the voltage up. Once it reaches the <b>threshold</b>, about −55 mV, gated sodium channels spring open. Na⁺ rushes in, pulled by both the concentration difference and the negative inside.',
				'Within a fraction of a millisecond the inside becomes positive, roughly +30 to +40 mV. This reversal is called <b>depolarisation</b>.'
			],
			changes: [
				'− pump',
				'~ Na⁺ channel opens; four Na⁺ move inside',
				'~ charges flip',
				'~ graph rises to its peak'
			],
			metrics: { mv: 'about +35 mV', speed: '?' },
			scene: { entities: { ...patch('depol'), ...graph(one, 1.8, true) } }
		},
		{
			short: 'K⁺ flows out',
			chapter: 'explore',
			title: 'Potassium gates open: back to negative',
			body: [
				'The sodium channels close almost at once. Now gated potassium channels open, and K⁺ flows out, carrying positive charge with it. The inside swings back to negative: <b>repolarisation</b>.',
				'It overshoots slightly, dipping a little below −70 mV, before settling. The whole spike, the <b>action potential</b>, lasts only about 1–2 milliseconds. The pump then quietly restores the ions.'
			],
			callout: {
				kind: 'warn',
				text: 'Only a tiny fraction of the ions cross in one impulse. The concentrations hardly change, which is why a nerve could fire many thousands of times even if its pumps stopped.'
			},
			changes: [
				'~ Na⁺ channel closes, K⁺ channel opens',
				'~ three K⁺ move outside',
				'+ pump',
				'~ graph completes the spike'
			],
			metrics: { mv: 'back to −70 mV', speed: '?' },
			scene: { entities: { ...patch('repol'), ...graph(one, 5, true) } }
		},
		{
			short: 'All or none',
			chapter: 'insight',
			title: 'An impulse is all or nothing',
			body: [
				'Drag the stimulus strength. Below threshold, the voltage wobbles and fades: no impulse. At threshold, a full spike fires. Make the stimulus stronger and <b>the spike gets no taller</b>.',
				'This is the <b>all-or-none</b> rule. A stronger stimulus, such as a harder pinch, shows up as <b>more impulses per second</b>, and often more neurons firing, never as bigger impulses.'
			],
			interact: {
				kind: 'slider',
				controls: [
					{ key: 's', label: 'Stimulus strength (%)', min: 0, max: 100, step: 25, value: 75 }
				]
			},
			changes: ['− membrane patch', '+ panel: stimulus and response', '~ graph follows the slider'],
			metrics: allOrNone(75).metrics,
			scene: allOrNone(75).scene,
			live: (v) => allOrNone(Number(v.s) || 0)
		},
		{
			short: 'A travelling wave',
			chapter: 'derive',
			title: 'Each patch sets off the next',
			body: [
				'Na⁺ that rushes in at one spot spreads a little along the inside and pushes the next patch of membrane to threshold. That patch fires, and sets off the one after. Drag the slider to watch the impulse move.',
				'The patch just behind is still recovering and cannot fire for a moment (the <b>refractory period</b>). So the impulse runs <b>one way only</b>, like a flame along a fuse.'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Impulse position', min: 0, max: 11, step: 1, value: 6 }]
			},
			changes: [
				'− graph and panel',
				'+ a length of unmyelinated axon',
				'~ the reversed charge moves along it'
			],
			metrics: travel(6).metrics,
			scene: travel(6).scene,
			live: (v) => travel(Number(v.p) || 0)
		},
		{
			short: 'Myelin',
			chapter: 'insight',
			title: 'Myelin makes the impulse jump',
			body: [
				'Many axons are wrapped in <b>myelin</b>, a fatty insulating sheath with small gaps, the <b>nodes of Ranvier</b>. Ions can cross the membrane only at the nodes.',
				'So the impulse leaps from node to node instead of creeping along every patch. This is <b>saltatory conduction</b> (from Latin <i>saltare</i>, to jump). It is faster and saves energy: speeds range from about 0.25 m/s in thin unmyelinated fibres to about 100 m/s in large myelinated ones.'
			],
			callout: {
				kind: 'insight',
				text: 'In multiple sclerosis the immune system damages myelin in the brain and spinal cord, so impulses slow down or fail.'
			},
			changes: [
				'+ myelin sheaths with nodes between them',
				'~ charges shown only at the nodes',
				'+ a jump arrow from node to node'
			],
			metrics: { mv: 'about +35 mV at the node', speed: '0.25 → about 100 m/s' },
			scene: { entities: tube(4, true) }
		},
		{
			short: 'Back to the dentist',
			chapter: 'insight',
			title: 'The anaesthetic plugs the sodium channels',
			body: [
				'A local anaesthetic such as lidocaine sits in the <b>sodium channels</b> of the nerve fibres near the injection. Na⁺ cannot rush in, so no patch there can reach its peak and fire the next.',
				'The impulse arrives at the numbed stretch and dies. Your brain never hears about the drill. As the drug washes away over the next few hours, the channels work again and feeling returns.'
			],
			callout: {
				kind: 'warn',
				text: 'Pufferfish carry tetrodotoxin, which blocks the same channels throughout the body, including the nerves to the breathing muscles. That is why badly prepared pufferfish can kill.'
			},
			changes: [
				'− axon',
				'+ the membrane patch, with a drug in the Na⁺ channel',
				'+ the tooth nerve on the right, impulse stopped'
			],
			metrics: { mv: 'stays near −70 mV', speed: 'blocked' },
			scene: {
				entities: {
					...patch('blocked'),
					n2: neuron(600, 215, 'sensory', { s: 0.6, impulse: 0.55 }),
					zone2: rect(621, 160, 55, 100, { tone: 'blue', fill: 0.12, width: 1.5, dashed: true }),
					x2t: text(710, 215, '✕', { size: 26, tone: 'error' }),
					x2: text(600, 330, 'impulse stops at the numbed stretch', { size: 15, tone: 'error' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Resting potential:</b> about −70 mV inside, kept by the Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in) and K⁺ leaking out.</li><li><b>Depolarisation:</b> at threshold (about −55 mV) Na⁺ channels open and Na⁺ rushes in.</li><li><b>Repolarisation:</b> K⁺ channels open and K⁺ flows out.</li><li><b>All or none:</b> stronger stimuli give more impulses, not bigger ones.</li><li><b>Saltatory conduction:</b> myelin makes the impulse jump between nodes of Ranvier.</li></ul>',
				'In real life: a local anaesthetic blocks Na⁺ channels, so the pain impulse never gets past the numbed stretch.'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens at the end of the axon, where one neuron meets the next.'
			},
			changes: ['− patch and nerve', '+ the full action potential with its phases'],
			metrics: { mv: '−70 → +35 → −70 mV', speed: 'up to about 100 m/s' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'During the rising phase of an action potential, what is moving, and which way?',
			choices: [
				{ text: 'K⁺ moving into the axon' },
				{ text: 'Na⁺ moving into the axon', correct: true },
				{ text: 'Na⁺ being pumped out of the axon' },
				{ text: 'Negative proteins leaving the axon' }
			],
			explain: 'At threshold gated Na⁺ channels open and Na⁺ rushes in, making the inside positive.'
		},
		{
			kind: 'choice',
			question: 'You press gently on your arm, then much harder. How does the nerve signal change?',
			choices: [
				{ text: 'Each impulse gets taller' },
				{ text: 'Each impulse travels faster' },
				{ text: 'Impulses come more often', correct: true }
			],
			explain:
				'Impulses are all or none, so strength is coded by how often they fire (and how many neurons fire), not by their size.'
		},
		{
			kind: 'choice',
			question: 'Why does an impulse travel faster along a myelinated axon?',
			choices: [
				{ text: 'Myelin carries the electric current itself, like a wire' },
				{ text: 'Myelin adds more sodium channels along the axon' },
				{
					text: 'The membrane fires only at the nodes, so the impulse jumps between them',
					correct: true
				},
				{ text: 'Myelin pumps ions faster' }
			],
			explain:
				'Myelin insulates the axon, so the action potential is regenerated only at the nodes of Ranvier: saltatory conduction.'
		},
		{
			kind: 'number',
			question:
				'An impulse travels 1 m from your toe to your spinal cord at 50 m/s. How many milliseconds does it take?',
			answer: 20,
			unit: 'ms',
			explain: '$1 \\div 50 = 0.02$ s, which is 20 ms.'
		}
	]
};

export default lesson;
