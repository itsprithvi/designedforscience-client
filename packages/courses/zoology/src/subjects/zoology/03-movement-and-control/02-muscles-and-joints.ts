import type { Entity } from '@dfs/engine';
import { skeletonJoint } from '@dfs/kit-bio-2d';
import { arc, circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `muscles-and-joints`.
 * Arm, hinge and ball-and-socket pictures are the kit's skeletonJoint. The
 * pivot joint (atlas and axis from above) is built from polygons here.
 */

type Entities = Record<string, Entity>;

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

// ── Steps 1–2: one arm ────────────────────────────────────────────────────
function oneArm(angle: number, q = false) {
	const bent = angle >= 75;
	const out: Entities = {
		arm: skeletonJoint(330, 215, 'hinge', {
			s: 0.8,
			angle,
			labels: q ? ['biceps'] : ['biceps', 'triceps'],
			highlight: q ? undefined : 'biceps',
			highlightTone: 'error'
		})
	};
	if (q) {
		out.q = text(620, 150, '?', { size: 48, tone: 'unknown' });
		out.qt = text(620, 200, 'what pulls it straight?', { size: 16 });
	} else {
		out.ang = text(640, 380, `elbow bent ${angle}°`, { size: 17 });
	}
	return {
		scene: { entities: out },
		metrics: {
			angle: `${angle}°`,
			biceps: q ? 'relaxed' : bent ? 'short and fat' : 'long and thin'
		}
	};
}

// ── Step 3: the pair ──────────────────────────────────────────────────────
function pair(): Entities {
	return {
		bend: skeletonJoint(200, 215, 'hinge', {
			s: 0.6,
			angle: 130,
			labels: ['biceps'],
			highlight: 'biceps',
			highlightTone: 'error',
			arrows: true
		}),
		straight: skeletonJoint(600, 215, 'hinge', {
			s: 0.6,
			angle: 10,
			labels: ['triceps'],
			highlight: 'triceps',
			highlightTone: 'error',
			arrows: true
		}),
		t1: text(200, 410, 'biceps pulls: arm bends', { size: 16 }),
		t2: text(600, 410, 'triceps pulls: arm straightens', { size: 16 })
	};
}

// ── Step 4: tendons and ligaments ─────────────────────────────────────────
function cords(): Entities {
	return {
		arm: skeletonJoint(230, 215, 'hinge', {
			s: 0.7,
			angle: 90,
			labels: ['tendons'],
			highlight: 'tendons'
		}),
		joint: skeletonJoint(600, 215, 'hinge', {
			view: 'joint',
			s: 0.85,
			labels: ['ligaments'],
			highlight: 'ligaments'
		}),
		t1: text(230, 415, 'tendon: muscle to bone', { size: 16 }),
		t2: text(600, 415, 'ligament: bone to bone', { size: 16 })
	};
}

// ── Step 5: inside a joint ────────────────────────────────────────────────
function inside(): Entities {
	return {
		joint: skeletonJoint(400, 215, 'hinge', { view: 'joint', s: 1, labels: true })
	};
}

// ── Step 6: hinge vs ball and socket ──────────────────────────────────────
function twoJoints(): Entities {
	return {
		hinge: skeletonJoint(220, 200, 'hinge', { view: 'joint', s: 0.8, angle: 45, arrows: true }),
		ball: skeletonJoint(570, 200, 'ballSocket', {
			view: 'joint',
			s: 0.8,
			angle: 25,
			arrows: true
		}),
		t1: text(220, 400, 'hinge: elbow, knee, fingers', { size: 16 }),
		t1b: text(220, 424, 'moves one way, like a door', { size: 15, bold: false }),
		t2: text(570, 400, 'ball and socket: shoulder, hip', { size: 16 }),
		t2b: text(570, 424, 'moves in every direction', { size: 15, bold: false })
	};
}

// ── Step 7: pivot (atlas and axis, seen from above) ───────────────────────
function pivot(): Entities {
	const cx = 520;
	const cy = 225;
	return {
		head: polygon(oval(150, 225, 70, 80), { tone: 'muted', fill: 0.1, width: 2 }),
		nose: polygon([135, 147, 150, 125, 165, 147], { tone: 'muted', fill: 0.2, width: 2 }),
		turn: arc(150, 225, 105, 60, 120, { arrow: true, tone: 'accent' }),
		turn2: arc(150, 225, 105, 120, 60, { arrow: true, tone: 'accent' }),
		headT: text(150, 350, 'head from above', { size: 15, tone: 'muted', bold: false }),
		headT2: text(150, 374, 'shaking “no”', { size: 16 }),
		ring: polygon(oval(cx, cy, 120, 80, 48), { tone: 'muted', fill: 0.25, width: 2.5 }),
		hole: polygon(oval(cx, cy + 12, 70, 50, 40), { tone: 'muted', fill: 0, width: 2 }),
		cord: polygon(oval(cx, cy + 30, 38, 26, 30), { tone: 'given', fill: 0.35, width: 1.8 }),
		peg: circle(cx, cy - 22, 16, { tone: 'accent', filled: true }),
		lig: segment(cx - 52, cy - 2, cx + 52, cy - 2, { tone: 'teal', width: 4 }),
		spin: arc(cx, cy - 22, 30, 30, 150, { arrow: true, tone: 'accent' }),
		front: text(cx, 120, 'front', { size: 15, tone: 'muted', bold: false }),
		l1: text(cx, 340, 'ring of the top neck bone (atlas)', { size: 16 }),
		l2: text(cx, 366, 'turns round a peg on the bone below (axis)', { size: 16, tone: 'accent' }),
		l3: text(cx + 150, cy + 30, 'spinal cord', { size: 15, tone: 'given', anchor: 'start' }),
		l3lead: segment(cx + 38, cy + 30, cx + 144, cy + 30, {
			tone: 'muted',
			width: 1.2,
			dashed: true
		})
	};
}

// ── Step 8: every kind of joint ───────────────────────────────────────────
function jointTable(hi?: number): Entities {
	return {
		t: table(
			40,
			60,
			[
				['Joint', 'How it moves', 'Where'],
				['Fixed (suture)', 'not at all', 'between skull bones'],
				['Cartilage pad', 'a little', 'between vertebrae'],
				['Hinge', 'one way, like a door', 'elbow, knee, fingers'],
				['Ball and socket', 'every direction', 'shoulder, hip'],
				['Pivot', 'turns round a peg', 'top of the neck'],
				['Gliding', 'bones slide', 'between wrist bones']
			],
			{ colW: [180, 250, 290], rowH: 46, size: 16, highlightRow: hi }
		)
	};
}

// ── Step 9: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		arm: skeletonJoint(210, 215, 'hinge', {
			s: 0.7,
			angle: 110,
			labels: ['biceps', 'triceps', 'tendons']
		}),
		joint: skeletonJoint(550, 215, 'hinge', { view: 'joint', s: 0.85, labels: true })
	};
}

const lesson: LessonInput = {
	id: 'muscles-and-joints',
	title: 'Muscles pull, never push',
	summary:
		'A muscle can only shorten and pull. So how do you straighten your arm? Meet muscles that work in pairs, the cords that tie them on, and the joints that let bones swing.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['skeleton'],
	metrics: [
		{ key: 'angle', label: 'Elbow' },
		{ key: 'biceps', label: 'Biceps' }
	],
	goals: [
		{ text: 'Explain why skeletal muscles work in opposing pairs', step: 3 },
		{ text: 'Tell tendons from ligaments', step: 4 },
		{ text: 'Describe cartilage and joint fluid in a movable joint', step: 5 },
		{ text: 'Compare hinge, ball-and-socket and pivot joints', step: 7 }
	],
	steps: [
		{
			short: 'Pull only',
			chapter: 'problem',
			title: 'A muscle can only pull',
			body: [
				'A muscle does one thing: it <b>contracts</b>, getting shorter and pulling on whatever it is tied to. It cannot lengthen itself and push.',
				'Bend your arm and feel the bulge on the front of your upper arm, your biceps. It pulls your forearm up. Now straighten your arm. The biceps can’t push it back down. <b>So what does?</b>'
			],
			changes: ['+ an arm, side on, nearly straight', '+ the biceps', '+ a “?”'],
			metrics: oneArm(10, true).metrics,
			scene: oneArm(10, true).scene
		},
		{
			short: 'Bend the arm',
			chapter: 'explore',
			title: 'Watch the biceps as the elbow bends',
			body: [
				'Drag the slider to bend the elbow. As the arm bends, the biceps gets <b>shorter and fatter</b>: it is contracting and pulling the forearm up.',
				'Watch the back of the arm too. That muscle, the triceps, gets longer and thinner as you bend. It is relaxed and being stretched.'
			],
			changes: ['~ the arm bends with the slider', '+ biceps and triceps labelled'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Elbow bend', min: 0, max: 150, step: 10, value: 40 }]
			},
			metrics: oneArm(40).metrics,
			scene: oneArm(40).scene,
			live: (v) => oneArm(Number(v.a) || 0)
		},
		{
			short: 'Muscle pairs',
			chapter: 'derive',
			title: 'Two muscles, pulling opposite ways',
			body: [
				'Since a muscle can only pull, every joint that moves both ways needs <b>two muscles</b>, one on each side. The biceps, on the front, pulls the forearm up and bends the elbow. The triceps, on the back, pulls the other way and straightens it.',
				'While one contracts, the other relaxes and is stretched. Muscles working against each other like this are an <b>antagonistic pair</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Your knee works the same way: the big muscles on the front of the thigh (quadriceps) straighten it, and those on the back (hamstrings) bend it.'
			},
			changes: ['− slider', '+ a bent arm, biceps working', '+ a straight arm, triceps working'],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: pair() }
		},
		{
			short: 'Tendons, ligaments',
			chapter: 'explore',
			title: 'The cords that hold it together',
			body: [
				'A muscle does not reach all the way to the bone. Its ends become tough, white cords called <b>tendons</b>, which tie muscle to bone. Grip hard and you can feel the tendons in your wrist.',
				'Bones are tied to other bones by different, slightly stretchy straps called <b>ligaments</b>. They hold a joint together and stop it bending the wrong way.'
			],
			callout: {
				kind: 'tip',
				text: 'A sprained ankle is a stretched or torn ligament. The thick cord above your heel is your Achilles tendon, joining the calf muscle to the heel bone.'
			},
			changes: [
				'− the two arms',
				'+ an arm with its tendons',
				'+ an elbow joint with its ligaments'
			],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: cords() }
		},
		{
			short: 'Inside a joint',
			chapter: 'explore',
			title: 'Why joints don’t grind',
			body: [
				'Where two bones meet and move, their ends are capped with smooth, slippery <b>cartilage</b>. Between them is a thin film of oily <b>synovial fluid</b>, made by a membrane that lines the joint, like oil in a hinge.',
				'Together they make a healthy joint slide more easily than ice on ice. A tough capsule and the ligaments wrap the whole joint.'
			],
			callout: {
				kind: 'warn',
				text: 'Cartilage has no blood vessels, so it repairs itself very slowly. When it wears thin with age or injury, bone rubs on bone: this is osteoarthritis, a common cause of stiff, painful knees and hips.'
			},
			changes: ['− arm', '+ a movable joint cut open, all parts labelled'],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: inside() }
		},
		{
			short: 'Hinge or ball',
			chapter: 'explore',
			title: 'Hinge joints and ball-and-socket joints',
			body: [
				'Your elbow can only fold one way, like a door on its hinges. That is a <b>hinge joint</b>; your knees and finger joints are hinges too.',
				'Your shoulder lets your arm swing forward, back, out to the side and round in a circle. Its rounded end sits in a cup: a <b>ball-and-socket joint</b>. Your hip is the other one.'
			],
			changes: [
				'− joint section',
				'+ a hinge joint swinging',
				'+ a ball-and-socket joint swinging'
			],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: twoJoints() }
		},
		{
			short: 'Pivot joint',
			chapter: 'explore',
			title: 'The joint that lets you say “no”',
			body: [
				'Shake your head “no”. Your skull sits on the top bone of your neck, which is a ring. A peg sticking up from the second neck bone fits inside that ring, held by a ligament.',
				'When you turn your head, the ring turns round the peg. A joint that lets one bone rotate on another is a <b>pivot joint</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Nodding “yes” uses a different joint: the skull rocking on the top neck bone.'
			},
			changes: [
				'− hinge and ball',
				'+ a head seen from above, turning',
				'+ the ring-and-peg joint in the neck'
			],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: pivot() }
		},
		{
			short: 'All the joints',
			chapter: 'insight',
			title: 'Not every joint moves',
			body: [
				'The skull sutures from the last lesson are joints too: <b>fixed joints</b> that do not move at all. Between your vertebrae are pads of cartilage that let each one move a little, so the whole backbone can bend.',
				'The freely moving joints, with cartilage caps and fluid inside, are called <b>synovial joints</b>. Hinge, ball-and-socket and pivot joints are all synovial, and so are the gliding joints between your wrist bones.'
			],
			changes: ['− neck joint', '+ table of joint types'],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: jointTable() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Muscles can only <b>contract</b> and pull, so they work in <b>antagonistic pairs</b>: biceps bends the elbow, triceps straightens it.</li><li><b>Tendons</b> join muscle to bone; <b>ligaments</b> join bone to bone.</li><li>In a movable (<b>synovial</b>) joint, cartilage caps the bones and synovial fluid lubricates them.</li><li><b>Hinge</b> joints (elbow, knee) move one way; <b>ball-and-socket</b> joints (shoulder, hip) move every way; a <b>pivot</b> joint (top of the neck) lets you turn your head. Skull sutures are fixed joints.</li><li>Keeping joints moving and muscles strong protects them as you age.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what tells a muscle when to pull? A message travels along a nerve.'
			},
			changes: ['− table', '+ arm and joint, labelled'],
			metrics: { angle: 'both ways', biceps: 'one of a pair' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You straighten your arm to reach a high shelf. What does the triceps do?',
			choices: [
				{ text: 'It relaxes while the biceps pushes the arm straight' },
				{ text: 'It contracts and pulls the forearm straight', correct: true },
				{ text: 'It lengthens and pushes on the forearm' }
			],
			explain:
				'Muscles can only pull; the triceps contracts to straighten the elbow while the biceps relaxes.'
		},
		{
			kind: 'choice',
			question:
				'A footballer tears the main band that holds the thigh bone to the shin bone. What was torn?',
			choices: [
				{ text: 'A tendon' },
				{ text: 'A muscle' },
				{ text: 'Cartilage' },
				{ text: 'A ligament', correct: true }
			],
			explain: 'Bands that join bone to bone are ligaments; tendons join muscle to bone.'
		},
		{
			kind: 'choice',
			question: 'Why can you swing your arm in a full circle at the shoulder but not at the elbow?',
			choices: [
				{ text: 'The shoulder is a ball-and-socket joint; the elbow is a hinge', correct: true },
				{ text: 'The shoulder has more muscles but the same kind of joint' },
				{ text: 'The elbow is a fixed joint' },
				{ text: 'The elbow has no cartilage' }
			],
			explain: 'A ball in a cup can move in every direction; a hinge folds in only one plane.'
		},
		{
			kind: 'choice',
			question: 'What mainly stops the bone ends in your knee from grinding as you walk?',
			choices: [
				{ text: 'Tendons wrapped round the joint' },
				{ text: 'Smooth cartilage and a film of synovial fluid', correct: true },
				{ text: 'The kneecap pressing the bones apart' }
			],
			explain:
				'Cartilage caps and synovial fluid make the surfaces slide; when cartilage wears away, bone rubs on bone (osteoarthritis).'
		}
	]
};

export default lesson;
