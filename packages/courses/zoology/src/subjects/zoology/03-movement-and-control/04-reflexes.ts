import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `reflexes`.
 * The reflex arc (skin, spinal cord cut across, muscle) and the knee-jerk
 * leg are built here from polygons, circles and segments: the kit has no
 * spinal cord or leg. In the cord section the back (dorsal) side is up:
 * sensory fibres enter at the back through a swelling holding their cell
 * bodies (dorsal root ganglion); motor fibres leave at the front.
 * The knee-jerk is monosynaptic (sensory → motor, no relay neuron).
 */

type Entities = Record<string, Entity>;
type Part = 'sensory' | 'relay' | 'motor' | 'brain';
const NERVE: Tone = 'given';

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

/** Spinal cord cut across, back (dorsal) side up. */
function cord(cx: number, cy: number, k: number, p = ''): Entities {
	const P = (pts: number[]) => pts.map((v, i) => (i % 2 ? cy + v * k : cx + v * k));
	return {
		[`${p}white`]: polygon(oval(cx, cy, 100 * k, 80 * k), { tone: 'muted', fill: 0.08, width: 2 }),
		[`${p}grey`]: polygon(
			P([
				0, -30, 25, -65, 50, -70, 40, -35, 25, -5, 50, 35, 60, 65, 30, 60, 0, 25, -30, 60, -60, 65,
				-50, 35, -25, -5, -40, -35, -50, -70, -25, -65
			]),
			{ tone: 'muted', fill: 0.3, width: 1.5 }
		),
		[`${p}canal`]: circle(cx, cy, 4 * k, { tone: 'muted', filled: true })
	};
}

// ── Steps 2–5: the reflex arc ─────────────────────────────────────────────
function arc(show: Part[], pulse: [number, number] | null, contract = false): Entities {
	const on = (p: Part) => show.includes(p);
	const out: Entities = {
		skin: polygon([50, 95, 250, 95, 250, 150, 50, 150], { tone: 'teal', fill: 0.15, width: 2 }),
		skinT: text(150, 175, 'skin of a fingertip', { size: 15, tone: 'muted', bold: false }),
		heat1: segment(90, 50, 90, 85, { tone: 'error', width: 3, arrow: 'end' }),
		heat2: segment(150, 50, 150, 85, { tone: 'error', width: 3, arrow: 'end' }),
		heat3: segment(210, 50, 210, 85, { tone: 'error', width: 3, arrow: 'end' }),
		heatT: text(270, 60, 'heat', { size: 16, tone: 'error', anchor: 'start' }),
		rec: circle(210, 122, 9, { tone: NERVE, filled: true }),
		...cord(600, 235, 1),
		cordT: text(600, 340, 'spinal cord, cut across', { size: 15, tone: 'muted', bold: false })
	};
	if (on('sensory')) {
		out.sen = polygon([210, 122, 506, 150], { open: true, tone: NERVE, width: 3.5 });
		out.sen2 = polygon([534, 150, 578, 192], { open: true, tone: NERVE, width: 3.5 });
		out.gang = circle(520, 150, 14, { tone: NERVE, filled: true });
		out.senT = text(360, 112, 'sensory neuron', { size: 16, tone: 'accent' });
	}
	if (on('relay')) {
		out.rel = polygon([578, 192, 600, 222, 592, 262], { open: true, tone: 'accent', width: 3.5 });
		out.relT = text(712, 205, 'relay', { size: 16, tone: 'accent', anchor: 'start' });
		out.relT2 = text(712, 228, 'neuron', { size: 16, tone: 'accent', anchor: 'start' });
	}
	if (on('motor')) {
		out.mot = polygon([592, 266, 530, 300, 250, 340], { open: true, tone: NERVE, width: 3.5 });
		out.motBody = circle(592, 266, 9, { tone: NERVE, filled: true });
		out.motT = text(400, 345, 'motor neuron', { size: 16, tone: 'accent' });
		out.muscle = polygon(oval(165, 345, contract ? 62 : 82, contract ? 36 : 26), {
			tone: 'error',
			fill: 0.35,
			width: 2
		});
		out.muscleT = text(165, 405, contract ? 'arm muscle contracts' : 'arm muscle', {
			size: 15,
			tone: 'error'
		});
	}
	if (on('brain')) {
		out.up = polygon([612, 180, 640, 120, 640, 40], {
			open: true,
			tone: NERVE,
			width: 3,
			dashed: true
		});
		out.upT = text(625, 36, 'to the brain: “ouch”', { size: 16, anchor: 'end' });
	}
	if (pulse) out.pulse = circle(pulse[0], pulse[1], 11, { tone: 'accent', filled: true });
	return out;
}

// ── Step 1: the hot pan ───────────────────────────────────────────────────
function hotPan(): Entities {
	return {
		flame1: polygon([150, 400, 170, 350, 190, 400], { tone: 'error', fill: 0.5, width: 1.5 }),
		flame2: polygon([200, 400, 225, 335, 250, 400], { tone: 'accent', fill: 0.5, width: 1.5 }),
		flame3: polygon([260, 400, 280, 350, 300, 400], { tone: 'error', fill: 0.5, width: 1.5 }),
		pan: polygon([120, 330, 330, 330, 310, 285, 140, 285], { tone: 'muted', fill: 0.5, width: 2 }),
		handle: segment(330, 300, 420, 290, { tone: 'muted', width: 8 }),
		hand: polygon(oval(225, 180, 45, 28), { tone: 'accent', fill: 0.2, width: 2 }),
		ghost: polygon(oval(225, 262, 45, 20), { tone: 'accent', fill: 0, width: 1.5, dashed: true }),
		jump: segment(225, 245, 225, 215, { arrow: 'end', width: 3, tone: 'accent' }),
		c1: panel(470, 120, 290, ['A: hand jumps away', 'B: you feel the burn'], {
			title: 'Which happens first?',
			size: 17
		}),
		q: text(615, 270, '?', { size: 44, tone: 'unknown' })
	};
}

// ── Step 6: knee-jerk ─────────────────────────────────────────────────────
function knee(tapped: boolean): Entities {
	// Seated: thigh level on the chair, shin hanging; the front of the leg faces right.
	const kx = 325;
	const ky = 228;
	const a = tapped ? (-40 * Math.PI) / 180 : 0;
	const R = (pts: number[]) => {
		const out: number[] = [];
		for (let i = 0; i < pts.length; i += 2) {
			const dx = pts[i]! - kx;
			const dy = pts[i + 1]! - ky;
			out.push(kx + dx * Math.cos(a) - dy * Math.sin(a), ky + dx * Math.sin(a) + dy * Math.cos(a));
		}
		return out;
	};
	return {
		chair: polygon([50, 244, 290, 244, 290, 262, 50, 262], {
			tone: 'muted',
			fill: 0.3,
			width: 1.5
		}),
		chairLeg: segment(70, 262, 70, 420, { tone: 'muted', width: 6 }),
		chairLeg2: segment(270, 262, 270, 420, { tone: 'muted', width: 6 }),
		thigh: polygon([60, 200, 320, 200, 340, 222, 320, 244, 60, 244], {
			tone: 'muted',
			fill: 0.12,
			width: 2
		}),
		quad: polygon(oval(195, 200, 115, tapped ? 17 : 12), {
			tone: 'error',
			fill: tapped ? 0.6 : 0.3,
			width: 2
		}),
		shin: polygon(R([306, 240, 338, 240, 336, 395, 310, 395]), {
			tone: 'muted',
			fill: 0.12,
			width: 2
		}),
		foot: polygon(R([310, 395, 336, 395, 376, 410, 376, 422, 308, 422]), {
			tone: 'muted',
			fill: 0.2,
			width: 2
		}),
		cap: circle(343, 214, 11, { tone: 'muted', filled: true }),
		tendon: polygon(R([345, 226, 338, 262]), { open: true, tone: 'teal', width: 4 }),
		hammerH: tapped
			? segment(520, 290, 462, 252, { tone: 'ink', width: 4 })
			: segment(430, 300, 372, 262, { tone: 'ink', width: 4 }),
		hammer: tapped
			? polygon([442, 234, 462, 240, 454, 266, 434, 260], { tone: 'error', fill: 0.6, width: 1.5 })
			: polygon([352, 244, 372, 250, 364, 276, 344, 270], { tone: 'error', fill: 0.6, width: 1.5 }),
		...cord(640, 150, 0.55, 'k'),
		kSen: polygon([240, 190, 470, 110, 628, 128], { open: true, tone: NERVE, width: 3 }),
		kMot: polygon([640, 172, 480, 180, 270, 196], { open: true, tone: 'accent', width: 3 }),
		kSyn: circle(634, 150, 6, { tone: 'accent', filled: true }),
		t1: text(470, 88, 'sensory: “muscle stretched”', { size: 15 }),
		t2: text(450, 212, 'motor: “contract”', { size: 15, tone: 'accent' }),
		t3: text(640, 215, 'one synapse in the cord', { size: 15 }),
		t4: text(
			620,
			405,
			tapped ? 'thigh muscle contracts: leg kicks' : 'tap just below the kneecap',
			{
				size: 17,
				tone: tapped ? 'accent' : 'ink'
			}
		)
	};
}

// ── Step 7: other reflexes ────────────────────────────────────────────────
function others(): Entities {
	return {
		t: table(
			50,
			70,
			[
				['Reflex', 'Set off by', 'Protects'],
				['Blink', 'something touching the eye', 'the eye'],
				['Pupil narrows', 'bright light', 'the retina'],
				['Cough', 'something in the windpipe', 'the lungs'],
				['Sneeze', 'irritation in the nose', 'the airways'],
				['Withdrawal', 'heat, a sharp point', 'the skin']
			],
			{ colW: [170, 310, 220], rowH: 48, size: 16 }
		),
		note: text(400, 400, 'the first four run through the brainstem, not the spinal cord', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 8: voluntary vs reflex ───────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			60,
			80,
			[
				['', 'Voluntary action', 'Reflex action'],
				['Example', 'picking up a cup', 'jerking off a hot pan'],
				['Who decides', 'you (the cerebrum)', 'nobody: automatic'],
				['Route', 'through the brain', 'spinal cord or brainstem'],
				['Speed', 'slower', 'very fast'],
				['Same every time?', 'no, you choose', 'yes']
			],
			{ colW: [190, 245, 245], rowH: 50, size: 16 }
		)
	};
}

const DONE_ALL: Part[] = ['sensory', 'relay', 'motor', 'brain'];

const lesson: LessonInput = {
	id: 'reflexes',
	title: 'Reflexes: why your hand moves before you feel the pain',
	summary:
		'Touch a hot pan and your hand jerks back before you feel “ouch”. Trace the shortcut through the spinal cord that makes this possible, then try the doctor’s knee-jerk test.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['nerves-and-signals'],
	metrics: [
		{ key: 'route', label: 'Signal route' },
		{ key: 'first', label: 'What comes first' }
	],
	goals: [
		{ text: 'Trace a reflex arc: receptor, sensory, relay and motor neurons, effector', step: 4 },
		{ text: 'Explain why a reflex is faster than a decision', step: 5 },
		{ text: 'Describe the knee-jerk reflex', step: 6 },
		{ text: 'Tell voluntary from involuntary (reflex) actions', step: 8 }
	],
	steps: [
		{
			short: 'Hot pan',
			chapter: 'problem',
			title: 'Which comes first?',
			body: [
				'You grab a pan handle that turns out to be scorching. Two things happen: your hand jerks away, and you feel the burn and think “ouch”.',
				'Most people say the pain comes first and makes you let go. Yet many people notice their hand is already off the pan when the pain arrives. <b>Which really comes first, and how?</b>'
			],
			changes: ['+ a hot pan and a hand jumping away', '+ the question: which first?'],
			metrics: { route: '?', first: '?' },
			scene: { entities: hotPan() }
		},
		{
			short: 'The alarm',
			chapter: 'explore',
			title: 'A sensor in the skin raises the alarm',
			body: [
				'Your skin has nerve endings that respond to dangerous heat. These are <b>receptors</b>: cells or nerve endings that detect a change, a <b>stimulus</b>.',
				'The receptor starts an impulse in a sensory neuron. It races up the arm to the spinal cord, entering at the back. The swelling on the way holds the sensory neurons’ cell bodies.'
			],
			changes: [
				'− pan',
				'+ skin with a heat receptor',
				'+ sensory neuron to the spinal cord',
				'+ the impulse'
			],
			metrics: { route: 'skin → spinal cord', first: '?' },
			scene: { entities: arc(['sensory'], [360, 136]) }
		},
		{
			short: 'The shortcut',
			chapter: 'explore',
			title: 'The spinal cord answers on its own',
			body: [
				'Inside the spinal cord the sensory neuron passes its signal across a synapse to a short <b>relay neuron</b>. The relay neuron passes it straight on to a motor neuron.',
				'No one asks the brain. The spinal cord, which is a thick bundle of nerve tissue running inside your backbone, makes the decision by itself.'
			],
			changes: ['+ relay neuron inside the spinal cord', '~ the impulse moves into the cord'],
			metrics: { route: 'skin → spinal cord → ?', first: '?' },
			scene: { entities: arc(['sensory', 'relay'], [600, 222]) }
		},
		{
			short: 'Pull away',
			chapter: 'explore',
			title: 'The muscle pulls your hand away',
			body: [
				'A motor neuron carries the order out of the front of the spinal cord and down to a muscle in the arm. The muscle contracts and pulls your hand off the pan. A muscle or gland that responds like this is an <b>effector</b>.',
				'The whole route has a name: the <b>reflex arc</b>. Receptor → sensory neuron → relay neuron → motor neuron → effector.'
			],
			callout: {
				kind: 'concept',
				text: 'A reflex is a fast, automatic response to a stimulus that you do not have to think about.'
			},
			changes: [
				'+ motor neuron to an arm muscle',
				'~ the muscle contracts',
				'~ the impulse reaches the muscle'
			],
			metrics: { route: 'skin → spinal cord → muscle', first: '?' },
			scene: { entities: arc(['sensory', 'relay', 'motor'], [262, 338], true) }
		},
		{
			short: 'Why so fast',
			chapter: 'insight',
			title: 'The brain hears about it afterwards',
			body: [
				'The spinal cord also sends the news up to your brain. But that is a longer route, through more synapses, and the brain then has to make sense of it. Crossing each synapse costs a little time.',
				'So the reflex wins. <b>Your hand moves first; the feeling of pain arrives a moment later.</b> Skipping the thinking brain saves precious time when your skin is burning.'
			],
			callout: {
				kind: 'warn',
				text: 'The pain does not cause the jerk. Both start from the same signal; the jerk takes the shortcut, the feeling takes the long way round.'
			},
			changes: ['+ the route up to the brain', '~ the impulse heads up to the brain'],
			metrics: { route: 'reflex arc', first: 'hand moves' },
			scene: { entities: arc(DONE_ALL, [640, 70], true) }
		},
		{
			short: 'Knee-jerk',
			chapter: 'explore',
			title: 'The doctor’s hammer test',
			body: [
				'A doctor taps the tendon just below your kneecap. This stretches the big muscle on the front of your thigh for an instant. Stretch receptors in the muscle fire, and the signal runs to the spinal cord.',
				'Here the sensory neuron connects <b>directly</b> to the motor neuron: no relay neuron, only one synapse. The thigh muscle contracts and your lower leg kicks. Switch between before and after the tap.'
			],
			callout: {
				kind: 'tip',
				text: 'Doctors test it because a normal kick shows that the sensory nerve, the spinal cord at that level and the motor nerve all work.'
			},
			changes: [
				'− reflex arc',
				'+ a leg, kneecap and hammer',
				'+ the two-neuron loop',
				'+ switch: before / after the tap'
			],
			interact: {
				kind: 'toggle',
				key: 'tap',
				label: 'Hammer',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before the tap' },
					{ value: 'after', label: 'After the tap' }
				]
			},
			metrics: { route: 'knee: two neurons', first: 'hand moves' },
			scene: { entities: knee(false) },
			live: (v) => ({ scene: { entities: knee(String(v.tap) === 'after') } })
		},
		{
			short: 'Other reflexes',
			chapter: 'explore',
			title: 'Reflexes guard you all day',
			body: [
				'You blink when dust touches your eye. Your pupils shrink in bright light. A crumb in your windpipe makes you cough; dust in your nose makes you sneeze.',
				'Each is fast, automatic and protective. Reflexes of the head and throat run through the <b>brainstem</b>, the base of the brain, instead of the spinal cord, but the plan is the same arc.'
			],
			changes: ['− leg', '+ table: other protective reflexes'],
			metrics: { route: 'cord or brainstem', first: 'hand moves' },
			scene: { entities: others() }
		},
		{
			short: 'You or reflex',
			chapter: 'insight',
			title: 'Voluntary and involuntary actions',
			body: [
				'Picking up a cup is a <b>voluntary action</b>: you decide, using the thinking part of your brain, and you can change your mind. A reflex is an <b>involuntary action</b>: automatic, quick and the same every time.',
				'The brain can sometimes overrule a reflex. Carrying a hot plate of food to the table, you may hold on rather than drop it, because you know what is coming.'
			],
			callout: {
				kind: 'tip',
				text: 'Newborns have reflexes that fade in the first months, such as gripping a finger placed in the palm. Doctors check them to follow a baby’s development.'
			},
			changes: ['− reflex table', '+ table: voluntary vs reflex'],
			metrics: { route: 'cord or brainstem', first: 'hand moves' },
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>reflex</b> is a fast, automatic, protective response to a <b>stimulus</b>.</li><li>The <b>reflex arc</b>: receptor → sensory neuron → relay neuron (in the spinal cord) → motor neuron → <b>effector</b> (a muscle or gland).</li><li>Skipping the thinking brain makes it fast: your hand leaves the hot pan before you feel the pain.</li><li>The <b>knee-jerk</b> needs only two neurons and one synapse; doctors use it to check nerves and spinal cord.</li><li>Reflexes are <b>involuntary</b>; picking up a cup is <b>voluntary</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the brain itself, and why you can’t tickle yourself.'
			},
			changes: ['− table', '+ the full reflex arc'],
			metrics: { route: 'reflex arc', first: 'hand moves' },
			scene: { entities: arc(DONE_ALL, null, true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In a reflex arc, which neuron carries the signal from the spinal cord to the muscle?',
			choices: [
				{ text: 'Sensory neuron' },
				{ text: 'Relay neuron' },
				{ text: 'Motor neuron', correct: true }
			],
			explain:
				'Motor neurons carry orders out of the brain or spinal cord to effectors such as muscles.'
		},
		{
			kind: 'choice',
			question:
				'You step on a drawing pin and lift your foot before it hurts. Why is the foot first?',
			choices: [
				{ text: 'Pain signals travel more slowly than all other signals' },
				{
					text: 'The reflex goes through the spinal cord, a shorter route than up to the brain',
					correct: true
				},
				{ text: 'The muscle in the foot senses the pin by itself' },
				{ text: 'The brain decides very quickly to lift the foot' }
			],
			explain:
				'The spinal cord triggers the movement directly; the message to the brain, where pain is felt, takes longer.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a voluntary action?',
			choices: [
				{ text: 'Your pupils shrinking in sunlight' },
				{ text: 'Sneezing at pepper' },
				{ text: 'Your leg kicking when the knee is tapped' },
				{ text: 'Raising your hand to answer a question', correct: true }
			],
			explain:
				'You decide to raise your hand; the others happen automatically, so they are reflexes.'
		},
		{
			kind: 'choice',
			question:
				'A doctor taps below a patient’s kneecap and the leg does not kick. What might this suggest?',
			choices: [
				{ text: 'A problem in the nerves or the spinal cord at that level', correct: true },
				{ text: 'The patient is choosing to keep still, as reflexes are voluntary' },
				{ text: 'Nothing: the knee-jerk only works in children' }
			],
			explain:
				'The knee-jerk needs a working sensory nerve, spinal cord and motor nerve, so a missing kick can point to a problem in one of them.'
		}
	]
};

export default lesson;
