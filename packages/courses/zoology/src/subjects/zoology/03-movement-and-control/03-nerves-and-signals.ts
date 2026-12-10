import type { Entity } from '@dfs/engine';
import { bodyOutline, neuron, synapse } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `nerves-and-signals`.
 *
 * Speeds (Guyton & Hall, nerve fibre classes, rounded): fastest myelinated
 * fibres (muscle sense, motor) about 70–120 m/s → "about 100 m/s"; touch
 * about 30–70 → 50; sharp pain about 5–30 → 20; dull, aching pain
 * (unmyelinated C fibres) about 0.5–2 → 1 m/s.
 * Toe to brain taken as about 1.5 m for an adult: 1.5 / 100 = 0.015 s;
 * 1.5 / 50 = 0.03 s; 1.5 / 20 = 0.075 s; 1.5 / 1 = 1.5 s.
 * The nerve cross-section is built from circles (no kit entity).
 */

type Entities = Record<string, Entity>;
const DIST = 1.5;

// ── Step 1: toe to brain ──────────────────────────────────────────────────
function toeToBrain(): Entities {
	const b = { x: 200, y: 225, s: 1 };
	return {
		body: bodyOutline(b.x, b.y, { show: ['body', 'brain'] }),
		path: polygon([168, 418, 172, 330, 180, 245, 200, 225, 200, 80, 200, 50], {
			open: true,
			tone: 'given',
			width: 3,
			dashed: true
		}),
		toe: circle(166, 420, 8, { tone: 'error', filled: true }),
		toeL: text(120, 410, 'stub!', { size: 16, tone: 'error', anchor: 'end' }),
		dist: text(330, 240, 'about 1.5 m', { size: 17, tone: 'given', anchor: 'start' }),
		q: text(570, 170, '?', { size: 48, tone: 'unknown' }),
		qT: text(570, 220, 'how long until the brain knows?', { size: 17 })
	};
}

// ── Steps 2–3, 6: one neuron ──────────────────────────────────────────────
function oneNeuron(o: { impulse?: number; hi?: string[]; labels?: true | string[] } = {}) {
	return {
		n: neuron(400, 200, 'motor', {
			labels: o.labels ?? ['dendrites', 'cellBody', 'nucleus', 'axon', 'terminals'],
			impulse: o.impulse,
			arrow: o.impulse !== undefined,
			highlight: o.hi
		})
	};
}

// ── Step 4: the speed slider ──────────────────────────────────────────────
const KINDS: Record<number, string> = {
	1: 'dull, aching pain',
	20: 'sharp pain',
	50: 'touch',
	100: 'fastest: muscle sense, motor'
};

function speedRace(v: number) {
	const t = DIST / v;
	const x0 = 90;
	const x1 = 710;
	const frac = Math.min(1, (v * 0.015) / DIST);
	const time = t >= 1 ? `${t.toFixed(1)} s` : `${Math.round(t * 1000)} ms`;
	return {
		scene: {
			entities: {
				track: segment(x0, 200, x1, 200, { tone: 'muted', width: 6 }),
				toe: text(x0, 240, 'toe', { size: 16 }),
				brain: text(x1, 240, 'brain', { size: 16 }),
				m: text(400, 240, '1.5 m', { size: 16, tone: 'muted', bold: false }),
				done: segment(x0, 200, x0 + (x1 - x0) * frac, 200, { tone: 'given', width: 6 }),
				sig: circle(x0 + (x1 - x0) * frac, 200, 12, { tone: 'given', filled: true }),
				after: text(400, 150, 'where the signal is after 15 ms', {
					size: 16,
					tone: 'muted',
					bold: false
				}),
				kind: text(400, 300, `${v} m/s: ${KINDS[v] ?? ''}`, { size: 18 }),
				work: text(400, 350, `time = distance ÷ speed = 1.5 m ÷ ${v} m/s = ${time}`, {
					size: 18,
					tone: 'accent'
				})
			}
		},
		metrics: { speed: `${v} m/s`, time }
	};
}

// ── Step 5: two waves of pain ─────────────────────────────────────────────
function twoPains(): Entities {
	const X = (t: number) => 90 + (t / 2) * 620;
	return {
		axis: segment(X(0), 300, X(2), 300, { arrow: 'end', width: 2.5 }),
		ax0: text(X(0), 330, '0 s', { size: 15 }),
		ax1: text(X(1), 330, '1 s', { size: 15 }),
		ax2: text(X(2) - 10, 330, '2 s', { size: 15 }),
		tick1: segment(X(1), 292, X(1), 308, { width: 2 }),
		m0: circle(X(0), 300, 9, { tone: 'error', filled: true }),
		m0t: text(X(0) + 4, 260, 'stub', { size: 16, tone: 'error', anchor: 'start' }),
		m1: circle(X(0.075), 300, 9, { tone: 'accent', filled: true }),
		m1l: segment(X(0.075), 290, X(0.25), 180, { tone: 'muted', width: 1.2, dashed: true }),
		m1t: text(X(0.25) + 6, 170, 'sharp “ow”: fast pain fibres', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		m2: circle(X(1.5), 300, 9, { tone: 'given', filled: true }),
		m2l: segment(X(1.5), 290, X(1.5), 230, { tone: 'muted', width: 1.2, dashed: true }),
		m2t: text(X(1.5), 215, 'deep ache: slow fibres', { size: 16, tone: 'given' }),
		note: text(400, 395, 'times for about 1.5 m of nerve, rounded', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 7: three kinds of neuron ─────────────────────────────────────────
function threeKinds(): Entities {
	return {
		sen: neuron(470, 95, 'sensory', { s: 0.6, impulse: 1 }),
		rel: neuron(470, 225, 'relay', { s: 0.6, impulse: 1 }),
		mot: neuron(470, 355, 'motor', { s: 0.6, impulse: 1 }),
		senT: text(30, 85, 'sensory', { size: 17, tone: 'given', anchor: 'start' }),
		senT2: text(30, 108, 'sense organ → CNS', { size: 15, bold: false, anchor: 'start' }),
		relT: text(30, 215, 'relay', { size: 17, tone: 'given', anchor: 'start' }),
		relT2: text(30, 238, 'links them inside', { size: 15, bold: false, anchor: 'start' }),
		motT: text(30, 345, 'motor', { size: 17, tone: 'given', anchor: 'start' }),
		motT2: text(30, 368, 'CNS → muscle', { size: 15, bold: false, anchor: 'start' }),
		cns: text(400, 428, 'CNS = central nervous system: the brain and spinal cord', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 9: a nerve is a cable ────────────────────────────────────────────
function nerveCable(): Entities {
	const out: Entities = {
		sheath: circle(260, 225, 150, { tone: 'muted', filled: true })
	};
	const bundles: [number, number][] = [
		[205, 170],
		[320, 175],
		[200, 285],
		[315, 290]
	];
	bundles.forEach(([bx, by], b) => {
		out[`b${b}`] = circle(bx, by, 50, { tone: 'muted' });
		const pts: [number, number][] = [
			[0, 0],
			[-26, -14],
			[26, -14],
			[-26, 16],
			[26, 16],
			[0, -30],
			[0, 30]
		];
		pts.forEach(([dx, dy], i) => {
			out[`m${b}_${i}`] = circle(bx + dx, by + dy, 11, { tone: 'teal', filled: true });
			out[`a${b}_${i}`] = circle(bx + dx, by + dy, 4.5, { tone: 'given', filled: true });
		});
	});
	out.vessel = circle(262, 232, 9, { tone: 'error', filled: true });
	out.lead1 = segment(337, 191, 470, 120, { tone: 'muted', width: 1.2, dashed: true });
	out.t1 = text(478, 120, 'one fibre (axon), in myelin', { size: 16, anchor: 'start' });
	out.lead2 = segment(355, 290, 470, 220, { tone: 'muted', width: 1.2, dashed: true });
	out.t2 = text(478, 220, 'a bundle of fibres', { size: 16, anchor: 'start' });
	out.lead3 = segment(271, 232, 470, 320, { tone: 'muted', width: 1.2, dashed: true });
	out.t3 = text(478, 320, 'blood vessel', { size: 16, anchor: 'start', tone: 'error' });
	out.cap = text(560, 400, 'a nerve cut across (drawn with far fewer fibres)', {
		size: 15,
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 10: recap ────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		n: neuron(400, 130, 'motor', { s: 0.75, labels: ['dendrites', 'axon', 'myelin'] }),
		sum: panel(
			150,
			280,
			500,
			[
				'sense organ → sensory neuron → brain or spinal cord',
				'brain or spinal cord → motor neuron → muscle',
				'neuron to neuron: chemicals cross a synapse'
			],
			{ title: 'The route of a message', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'nerves-and-signals',
	title: 'Nerves: how fast is a message from toe to brain?',
	summary:
		'You stub your toe. How long before your brain knows? Follow the signal along a nerve cell, work out its speed, and find out why the ache arrives a second after the “ow”.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'dist', label: 'Toe to brain' },
		{ key: 'speed', label: 'Signal speed' },
		{ key: 'time', label: 'Time taken' }
	],
	goals: [
		{ text: 'Name the parts of a neuron and the direction a signal travels', step: 2 },
		{ text: 'Use time = distance ÷ speed for a nerve signal', step: 4 },
		{ text: 'Explain what the myelin sheath does', step: 6 },
		{ text: 'Tell sensory, relay and motor neurons apart', step: 7 },
		{ text: 'Describe how a signal crosses a synapse', step: 8 }
	],
	steps: [
		{
			short: 'Stub your toe',
			chapter: 'problem',
			title: 'How long before your brain knows?',
			body: [
				'You stub your toe on a table leg. Something has to carry the news from your toe, up your leg and spine, to your brain: about 1.5 metres in an adult.',
				'Is that instant? Does it take a second? And why does the worst of the pain so often arrive a moment <i>after</i> the knock?'
			],
			changes: ['+ a body with the brain marked', '+ the route from toe to brain', '+ a “?”'],
			metrics: { dist: 'about 1.5 m', speed: '?', time: '?' },
			scene: { entities: toeToBrain() }
		},
		{
			short: 'A nerve cell',
			chapter: 'explore',
			title: 'The cell that carries the message',
			body: [
				'Messages travel along nerve cells, or <b>neurons</b>. A neuron has short branches, the <b>dendrites</b>, that pick up signals; a <b>cell body</b> with the nucleus; and one long, thin fibre, the <b>axon</b>, that carries the signal away to its branched ends.',
				'Axons can be astonishingly long. The neurons that sense your toe run from the toe to your spine, well over a metre, yet each is a single cell.'
			],
			changes: ['− body', '+ one neuron, all parts labelled'],
			metrics: { dist: 'about 1.5 m', speed: '?', time: '?' },
			scene: { entities: oneNeuron({ impulse: 0 }) }
		},
		{
			short: 'The impulse',
			chapter: 'explore',
			title: 'An electrical signal runs along the axon',
			body: [
				'The signal is a tiny, brief change in electrical charge across the neuron’s outer membrane, made by charged particles (ions) rushing in and out. Each patch of membrane triggers the next, so the change sweeps along the axon. This travelling wave is a <b>nerve impulse</b>.',
				'In the body it normally runs one way: dendrites → cell body → axon → ends.'
			],
			callout: {
				kind: 'warn',
				text: 'A nerve is not a copper wire carrying current. Wire signals are far faster; a nerve impulse is re-made at every point along the way, which is slower but never fades.'
			},
			changes: ['~ the impulse travels along the axon', '+ arrow showing the direction'],
			metrics: { dist: 'about 1.5 m', speed: '?', time: '?' },
			scene: { entities: oneNeuron({ impulse: 1 }) }
		},
		{
			short: 'Work out the time',
			chapter: 'derive',
			title: 'Speed, distance and time',
			body: [
				'Nerve fibres do not all run at the same speed. The fastest carry about <b>100 metres per second</b>, roughly the speed of a racing car. Others crawl along at about 1 m/s, walking pace.',
				'Use time = distance ÷ speed. At 100 m/s, 1.5 m takes 1.5 ÷ 100 = 0.015 s, or 15 milliseconds: about a tenth of the time of a blink. Try the slower fibres with the slider.'
			],
			changes: ['− neuron', '+ a 1.5 m track from toe to brain', '+ slider: fibre speed'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'v',
						label: 'Fibre speed (m/s)',
						min: 1,
						max: 100,
						value: 100,
						snaps: [1, 20, 50, 100]
					}
				]
			},
			metrics: { dist: 'about 1.5 m', ...speedRace(100).metrics },
			scene: speedRace(100).scene,
			live: (v) => {
				const s = [1, 20, 50, 100].includes(Number(v.v)) ? Number(v.v) : 100;
				const r = speedRace(s);
				return { scene: r.scene, metrics: { dist: 'about 1.5 m', ...r.metrics } };
			}
		},
		{
			short: 'Ow, then ache',
			chapter: 'insight',
			title: 'Why the ache comes after the “ow”',
			body: [
				'Pain travels on two kinds of fibre. Thin fibres with a little insulation carry a sharp, clear “ow” at around 20 m/s, so it arrives in under a tenth of a second.',
				'Even thinner fibres with no insulation carry a deep, throbbing ache at about 1 m/s. From your toe that takes over a second. That is the familiar pause, then the wave of pain.'
			],
			callout: {
				kind: 'insight',
				text: 'Rubbing a knock really can help a little: touch signals on fast fibres reach the spinal cord first and partly turn down the pain signals there.'
			},
			changes: ['− track and slider', '+ a time line: sharp pain, then ache'],
			metrics: { dist: 'about 1.5 m', speed: '20 and 1 m/s', time: '0.08 s, 1.5 s' },
			scene: { entities: twoPains() }
		},
		{
			short: 'Myelin',
			chapter: 'explore',
			title: 'Insulation makes signals faster',
			body: [
				'The fastest axons are wrapped in a fatty sheath, the <b>myelin sheath</b>, with tiny bare gaps every millimetre or so (nodes of Ranvier). The impulse cannot be re-made under the fat, so it leaps from gap to gap.',
				'Leaping is far quicker than creeping along every point. Thick, myelinated fibres are the 100 m/s ones; thin, bare fibres are the slow ones.'
			],
			callout: {
				kind: 'tip',
				text: 'In multiple sclerosis (MS), the body’s own defences damage myelin in the brain and spinal cord, so signals slow down or fail.'
			},
			changes: ['− time line', '+ neuron with the myelin sheath and gaps marked'],
			metrics: { dist: 'about 1.5 m', speed: 'up to about 100 m/s', time: '15 ms' },
			scene: {
				entities: oneNeuron({ impulse: 1, hi: ['myelin', 'nodes'], labels: ['myelin', 'nodes'] })
			}
		},
		{
			short: 'Three kinds',
			chapter: 'explore',
			title: 'In, between and out',
			body: [
				'<b>Sensory neurons</b> carry signals from sense organs, like the skin of your toe, to the spinal cord and brain. <b>Motor neurons</b> carry orders the other way, from the brain and spinal cord out to muscles.',
				'Inside the brain and spinal cord, which together make the <b>central nervous system</b> (CNS), <b>relay neurons</b> link one to the other. Your brain alone has about 86 billion neurons, most of them this linking kind.'
			],
			changes: ['− single neuron', '+ a sensory, a relay and a motor neuron'],
			metrics: { dist: 'about 1.5 m', speed: 'up to about 100 m/s', time: '15 ms' },
			scene: { entities: threeKinds() }
		},
		{
			short: 'The synapse',
			chapter: 'explore',
			title: 'Crossing the gap between neurons',
			body: [
				'Neurons do not quite touch. Between the end of one and the start of the next is a gap about 20–40 millionths of a millimetre wide: a <b>synapse</b>. The electrical impulse cannot jump it.',
				'Instead, the arriving impulse makes the axon’s end release a chemical, a <b>neurotransmitter</b>. It drifts across the gap and fits receptors on the next neuron, which may then start an impulse of its own.'
			],
			callout: {
				kind: 'insight',
				text: 'Synapses make signals one-way and let the brain weigh many inputs at once. Many medicines, and drugs such as caffeine and nicotine, work by acting at synapses.'
			},
			changes: ['− three neurons', '+ a synapse releasing neurotransmitter'],
			metrics: { dist: 'about 1.5 m', speed: 'up to about 100 m/s', time: '15 ms' },
			scene: {
				entities: {
					s: synapse(400, 225, {
						labels: ['knob', 'vesicles', 'neurotransmitter', 'gap', 'receptors'],
						release: 1,
						arrow: true
					})
				}
			}
		},
		{
			short: 'Nerve vs neuron',
			chapter: 'insight',
			title: 'A nerve is a cable of many fibres',
			body: [
				'The words get mixed up. A <b>neuron</b> is one cell. A <b>nerve</b> is a bundle of the long fibres of many neurons, wrapped together with blood vessels, like the many wires inside one cable.',
				'One nerve can carry sensory fibres coming in and motor fibres going out, side by side. A cut nerve can mean both numbness and weakness.'
			],
			changes: ['− synapse', '+ a nerve cut across: bundles of myelinated fibres'],
			metrics: { dist: 'about 1.5 m', speed: 'up to about 100 m/s', time: '15 ms' },
			scene: { entities: nerveCable() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>neuron</b> has dendrites, a cell body and a long <b>axon</b>; the impulse runs dendrites → cell body → axon.</li><li>A <b>nerve impulse</b> is a wave of electrical change along the membrane, not current in a wire.</li><li>Fast, <b>myelinated</b> fibres carry about 100 m/s: toe to brain in about 15 ms. Slow pain fibres take over a second, so the ache comes after the “ow”.</li><li><b>Sensory</b> neurons carry signals in, <b>motor</b> neurons carry them out to muscles, <b>relay</b> neurons link them.</li><li>At a <b>synapse</b>, a neurotransmitter chemical carries the signal across the gap.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if signals take time, how does your hand jump off a hot pan before you even feel it?'
			},
			changes: ['− nerve section', '+ labelled neuron', '+ the route of a message'],
			metrics: { dist: 'about 1.5 m', speed: 'up to about 100 m/s', time: '15 ms' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A touch signal travels 1.2 m from a hand to the brain at 60 m/s. How many milliseconds does it take?',
			answer: 20,
			unit: 'ms',
			explain: '$1.2 \\div 60 = 0.02$ s, which is 20 milliseconds.'
		},
		{
			kind: 'choice',
			question: 'Which part of a neuron carries the impulse away from the cell body?',
			choices: [
				{ text: 'The dendrites' },
				{ text: 'The nucleus' },
				{ text: 'The axon', correct: true },
				{ text: 'The synapse' }
			],
			explain: 'Dendrites bring signals in; the long axon carries the impulse away to its ends.'
		},
		{
			kind: 'choice',
			question: 'How does a signal get from one neuron to the next?',
			choices: [
				{ text: 'A chemical is released and crosses a tiny gap', correct: true },
				{ text: 'The electrical current flows straight through, as in a wire' },
				{ text: 'The two neurons are fused into one long cell' }
			],
			explain:
				'At a synapse the impulse triggers release of a neurotransmitter, which crosses the gap and acts on the next neuron.'
		},
		{
			kind: 'choice',
			question: 'In a disease that strips the myelin from axons, what would you expect?',
			choices: [
				{ text: 'Faster signals, because there is less in the way' },
				{ text: 'No change, because myelin is only padding' },
				{ text: 'Slower or failed signals', correct: true }
			],
			explain:
				'Myelin lets the impulse leap between gaps; without it signals slow down or fail, as in multiple sclerosis.'
		}
	]
};

export default lesson;
