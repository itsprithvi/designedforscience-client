import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/05-diffusion.md
 * Drawing style from what-is-chemistry: particleBox for particles; air is
 * grey (muted), the spreading substance is the box's second kind (accent),
 * and `diffuse` 0 → 1 spreads it.
 *
 * Numbers (python3): mean speed of N2 at 20 °C 471 m/s (rms 511) → "about
 * 500 m/s". Chance all n particles are in the left half: (1/2)^n → 1/4, 1/16,
 * 1/1024, 1/1 048 576. NH3 = 14.0 + 3 × 1.0 = 17.0, HCl = 1.0 + 35.5 = 36.5
 * (kit masses); the ring is drawn where Graham's rule puts it, 59 % of the way
 * from the ammonia end (√(36.5/17) = 1.47; 1.47 / 2.47 = 0.594).
 */

type Entities = Record<string, Entity>;

const ROOM = { x: 110, y: 90, w: 580, h: 270 };
const orange = () => circle(70, 330, 24, { tone: 'accent', filled: true });
const friend = () => counter(730, 330, { r: 24, style: 'person', tone: 'blue' });

// ── Step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		room: rect(ROOM.x, ROOM.y, ROOM.w, ROOM.h, { fill: 0, width: 2.5 }),
		orange: orange(),
		orangeL: text(70, 380, 'peeled orange', { size: 15 }),
		friend: friend(),
		gap: segment(130, 320, 670, 320, { dashed: true, width: 2, tone: 'muted', arrow: 'both' }),
		gapL: text(400, 300, '5 m', { size: 18 }),
		what: text(400, 210, '?', { size: 72, tone: 'unknown' }),
		top: text(400, 60, 'No fan. No wind. Doors shut.', { size: 18 }),
		later: text(400, 410, 'About a minute later: “I can smell orange!”', { size: 18 })
	};
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
function spreadWord(t: number): string {
	if (t >= 60) return 'the whole room';
	if (t >= 45) return 'nearly across';
	if (t >= 30) return 'halfway';
	return 'near the orange';
}

function spreading(t: number) {
	const s = Math.max(0, Math.min(60, Math.round(t / 15) * 15));
	return {
		scene: {
			entities: {
				room: particleBox(ROOM.x, ROOM.y, ROOM.w, ROOM.h, {
					n: 30,
					r: 7,
					tone: 'muted',
					heat: 2,
					n2: 12,
					r2: 8,
					tone2: 'accent',
					diffuse: s / 60,
					lid: true,
					seed: 11,
					phase: s / 15
				}),
				orange: orange(),
				orangeL: text(70, 380, 'peeled orange', { size: 15 }),
				friend: friend(),
				clock: text(400, 60, `Time: ${s} s`, { size: 20, tone: 'accent' })
			}
		},
		metrics: { spread: spreadWord(s), speed: '?', chance: '?' }
	};
}

// ── Step 3: fast but slow ───────────────────────────────────────────────────
const rnd = (i: number, k: number) => {
	const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return v - Math.floor(v);
};

function zigzag(): Entities {
	const out: Entities = {
		box: rect(60, 120, 680, 210, { fill: 0, width: 2.5 }),
		straight: segment(80, 160, 720, 160, {
			dashed: true,
			width: 2,
			tone: 'muted',
			arrow: 'end'
		}),
		straightL: text(400, 140, 'flying straight: 500 m in 1 s', { size: 17 }),
		zigL: text(400, 360, 'real path: billions of bumps every second', { size: 17 })
	};
	let [x, y] = [100, 250];
	for (let i = 0; i < 14; i++) {
		const ang = rnd(i, 3) * 2 * Math.PI;
		const len = 28 + rnd(i, 4) * 22;
		const nx = Math.max(80, Math.min(380, x + Math.cos(ang) * len + 9));
		const ny = Math.max(195, Math.min(310, y + Math.sin(ang) * len));
		out[`z${i}`] = segment(x, y, nx, ny, { width: 1.8, tone: 'accent' });
		[x, y] = [nx, ny];
	}
	out.p = counter(x, y, { r: 9, tone: 'accent' });
	return out;
}

// ── Step 4: hot and cold tea ────────────────────────────────────────────────
function tea(later: boolean) {
	const out: Entities = {};
	const cups: [string, number, string, number][] = [
		['cold', 230, 'cold water, 10 °C', 0.3],
		['hot', 570, 'hot water, 80 °C', 1]
	];
	for (const [id, x, label, d] of cups) {
		out[`${id}Cup`] = glass('beaker', x, 390, {
			w: 220,
			h: 240,
			fill: 0.85,
			liquid: 'blue',
			liquidAlpha: 0.15
		});
		out[`${id}Str`] = segment(x, 125, x, 165, { width: 1.5, tone: 'muted' });
		out[`${id}Bag`] = rect(x - 18, 162, 36, 40, { tone: 'accent', fill: 0.5, width: 2 });
		out[`${id}Tea`] = particleBox(x - 100, 205, 200, 180, {
			n: 0,
			r: 8,
			heat: 2,
			n2: 14,
			r2: 8,
			tone2: 'accent',
			diffuse: later ? d : 0,
			diffuseFrom: 'top',
			outline: false,
			seed: id === 'cold' ? 12 : 13,
			phase: later ? 1 : 0
		});
		out[`${id}L`] = text(x, 100, label, { size: 17 });
	}
	return {
		scene: { entities: out },
		metrics: {
			spread: later ? 'hot: all through · cold: near the bag' : 'near the bags',
			speed: 'faster when hotter',
			chance: '?'
		}
	};
}

// ── Step 5: why spread ──────────────────────────────────────────────────────
const NS = [2, 4, 10, 20];
const ODDS: Record<number, string> = { 2: '4', 4: '16', 10: '1024', 20: '1 048 576' };

function chances(nRaw: number) {
	const n = NS.reduce((a, b) => (Math.abs(b - nRaw) < Math.abs(a - nRaw) ? b : a), 2);
	const out: Entities = {
		box: rect(60, 120, 360, 240, { fill: 0, width: 2.5 }),
		mid: segment(240, 120, 240, 360, { dashed: true, width: 2, tone: 'muted' }),
		boxL: text(150, 100, 'all on the left', { size: 17 }),
		rightL: text(330, 100, 'right half', { size: 17, tone: 'muted', bold: false }),
		work: panel(
			450,
			120,
			320,
			[
				'Each particle: left or right, 50 : 50',
				'All on the left: $\\frac{1}{2} \\times \\frac{1}{2} \\times \\dots$',
				'Every extra particle: × ½ again',
				`${n} particles: 1 in ${ODDS[n]}`
			],
			{ title: 'Chance', size: 16, highlight: 3 }
		)
	};
	for (let i = 0; i < n; i++)
		out[`c${i}`] = counter(85 + 43 * (i % 4), 148 + 46 * Math.floor(i / 4), {
			r: 13,
			tone: 'accent'
		});
	return {
		scene: { entities: out },
		metrics: { spread: 'the whole room', speed: 'about 500 m/s', chance: `1 in ${ODDS[n]}` }
	};
}

// ── Step 6: the white ring ──────────────────────────────────────────────────
const RING_X = 60 + 0.594 * 680;

function ring(revealed: boolean): Entities {
	const out: Entities = {
		ask: text(400, 120, 'Where will the white ring form?', { size: 20, tone: 'unknown' }),
		tube: rect(60, 210, 680, 50, { fill: 0, width: 2.5 }),
		plugA: circle(80, 235, 16, { tone: 'muted', filled: true }),
		plugB: circle(720, 235, 16, { tone: 'muted', filled: true }),
		aL: text(62, 185, 'ammonia, $\\ce{NH3}$', { size: 17, anchor: 'start' }),
		aM: text(80, 290, '17', { size: 17 }),
		bL: text(738, 185, 'hydrogen chloride, $\\ce{HCl}$', { size: 17, anchor: 'end' }),
		bM: text(720, 290, '36.5', { size: 17 })
	};
	if (revealed) {
		out.ring = rect(RING_X - 8, 206, 16, 58, { tone: 'ink', fill: 0.9, width: 2 });
		out.ringL = text(RING_X, 320, 'white ring: ammonium chloride', { size: 17, tone: 'result' });
		out.eq = text(400, 380, '$\\ce{NH3 + HCl -> NH4Cl}$', { size: 24 });
	}
	return out;
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		room: particleBox(60, 110, 360, 220, {
			n: 24,
			r: 7,
			tone: 'muted',
			heat: 2,
			n2: 12,
			r2: 8,
			tone2: 'accent',
			diffuse: 1,
			lid: true,
			seed: 11
		}),
		roomL: text(240, 360, 'Diffusion: from crowded to spread out', { size: 17 }),
		r1: text(600, 170, 'hotter → faster', { size: 19 }),
		r2: text(600, 215, 'lighter → faster', { size: 19 }),
		r3: text(600, 260, 'gas fast, liquid slow', { size: 19 }),
		all: text(400, 410, 'Random movement + huge numbers = spreading', { size: 19 })
	};
}

const DONE = { spread: 'the whole room', speed: 'about 500 m/s', chance: '1 in 1 048 576' };

const lesson: LessonInput = {
	id: 'diffusion',
	title: 'Diffusion: why smells spread',
	summary:
		'Peel an orange and soon the whole room smells of it, with no fan and no wind. Moving particles carry the smell all by themselves.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['particles-everywhere'],
	metrics: [
		{ key: 'spread', label: 'Smell has reached' },
		{ key: 'speed', label: 'Particle speed' },
		{ key: 'chance', label: 'All stay on one side' }
	],
	goals: [
		{ text: 'Describe diffusion as particles spreading out on their own', step: 2 },
		{ text: 'Explain why fast particles still take a minute to cross a room', step: 3 },
		{ text: 'Say how temperature changes the speed of diffusion', step: 4 },
		{ text: 'Show with chances why particles end up spread out', step: 5 },
		{ text: 'Predict that lighter particles diffuse faster', step: 6 }
	],
	steps: [
		{
			short: 'Orange in the air',
			chapter: 'problem',
			title: 'How does the smell get across the room?',
			body: [
				'Peel an orange at one end of a room with the doors and windows shut and no fan. About a minute later, a friend 5 m away can smell it.',
				'Nothing blew the smell across. So <b>how did the smell get there?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You smell something when a few of its particles reach your nose. So the orange’s particles must have crossed the room.'
			},
			changes: ['+ a still room', '+ an orange and a friend 5 m apart', '+ the question'],
			metrics: { spread: '?', speed: '?', chance: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Spreading out',
			chapter: 'explore',
			title: 'Smell particles spread out on their own',
			body: [
				'Drag the slider. The orange’s particles start crowded near the orange. Bumped about by air particles, they wander off in every direction, and soon they are <b>spread through the whole room</b>.',
				'Particles spreading out on their own, from where they are crowded to where they are few, is called <b>diffusion</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Diffusion needs no wind and no fan. Even in perfectly still air, the particles’ own movement spreads them, though slowly. A fan only speeds it up.'
			},
			changes: ['+ air particles', '+ orange smell particles', '+ slider: time'],
			metrics: spreading(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 60, step: 15, value: 0 }]
			},
			scene: spreading(0).scene,
			live: (v) => spreading(Number(v.t) || 0)
		},
		{
			short: 'Fast but slow',
			chapter: 'insight',
			title: '500 metres a second, yet a minute to cross the room',
			body: [
				'Air particles are fast. At room temperature they fly at <b>about 500 metres per second</b>, faster than a jet plane.',
				'But the room is crowded. A smell particle hits an air particle <b>billions of times every second</b>, and each bump sends it off in a new direction. Its path is a wild zigzag, so by bumping alone it would take days to get a few metres. In a real room, slow air currents (warmed by people, lamps and walls) carry the smell across in about a minute, and diffusion spreads it into every corner.'
			],
			callout: {
				kind: 'insight',
				text: 'In a liquid the particles touch, so bumps are even more frequent. That is why a drop of ink spreads through still water far more slowly than a smell through air.'
			},
			changes: ['− particle box', '+ a straight path and a zigzag path'],
			metrics: { spread: 'the whole room', speed: 'about 500 m/s', chance: '?' },
			scene: { entities: zigzag() }
		},
		{
			short: 'Hot and cold tea',
			chapter: 'explore',
			title: 'Hotter particles spread faster',
			body: [
				'Dip one tea bag into cold water and another into hot water. Switch to “after 2 minutes”. The hot tea is already brown all through; the cold one has <b>barely started</b>.',
				'In hot water, the particles move faster, so they hit harder and more often, and the tea particles wander away from the bag faster. <b>The hotter it is, the faster diffusion happens.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'The same is true in air: you smell hot food from much farther away than cold food.'
			},
			changes: [
				'− the paths',
				'+ cold and hot water, each with a tea bag',
				'+ switch: just dipped or after 2 minutes'
			],
			metrics: tea(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'When',
				value: 'dipped',
				options: [
					{ value: 'dipped', label: 'Just dipped' },
					{ value: 'later', label: 'After 2 minutes' }
				]
			},
			scene: tea(false).scene,
			live: (v) => tea(String(v.when) === 'later')
		},
		{
			short: 'Why spread?',
			chapter: 'derive',
			title: 'Bunched up is possible, but hugely unlikely',
			body: [
				'Each particle moves at random, so at any moment it is as likely to be in the left half of the box as the right. For 2 particles, the chance that both are on the left is $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.',
				'Drag the slider. Every extra particle halves the chance again. With 20, it is 1 in about a million. A real smell has billions of billions of particles, so the chance they all stay bunched up is <b>so small it never happens</b>. Spread out is what you see.'
			],
			callout: {
				kind: 'warn',
				text: 'Particles don’t “want” to spread out, and they don’t know where the empty space is. Each one moves at random. Spreading happens because there are far more ways to be spread out than bunched up.'
			},
			changes: [
				'− beakers',
				'+ a box split in two halves',
				'+ chance panel',
				'+ slider: number of particles'
			],
			metrics: chances(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Particles',
						min: 2,
						max: 20,
						step: 1,
						value: 2,
						snaps: [2, 4, 10, 20]
					}
				]
			},
			scene: chances(2).scene,
			live: (v) => chances(Number(v.n) || 2)
		},
		{
			short: 'The white ring',
			chapter: 'predict',
			title: 'Two gases race along a tube. Where do they meet?',
			body: [
				'A teacher puts cotton wool soaked in ammonia solution at one end of a long glass tube and cotton wool soaked in hydrochloric acid at the other. Their gases diffuse along the tube, and where they meet they make a <b>white ring</b> of a new solid. Where will it form?'
			],
			revealBody: [
				'The ring forms <b>nearer the hydrogen chloride end</b>. An ammonia particle (17 on the scale chemists use) is about half as heavy as a hydrogen chloride particle (36.5), so at the same temperature it moves faster and travels farther in the same time.',
				'Where they meet, they join up as ammonium chloride: $\\ce{NH3 + HCl -> NH4Cl}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Both gases are harmful to breathe, so a teacher does this in a fume cupboard, with stoppers in both ends of the tube.'
			},
			changes: [
				'− box and panel',
				'+ a glass tube with ammonia and hydrogen chloride at the ends',
				'~ (after you answer) the white ring and its equation'
			],
			metrics: { spread: 'the whole room', speed: 'lighter is faster', chance: '1 in 1 048 576' },
			predict: {
				question: 'The white ring forms…',
				choices: [
					{
						text: 'exactly in the middle',
						hint: 'That would mean both gases travel at the same speed. Compare how heavy their particles are.'
					},
					{
						text: 'nearer the ammonia end',
						hint: 'The ring forms where they meet. Which gas got farther? Lighter particles move faster.'
					},
					{ text: 'nearer the hydrogen chloride end', correct: true },
					{
						text: 'nowhere: the gases push each other back',
						hint: 'Gas particles have lots of empty space between them, so they can pass through each other’s gas and meet.'
					}
				]
			},
			scene: { entities: ring(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: ring(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Diffusion</b> is particles spreading out on their own, from where they are crowded to where they are few.</li><li>It needs no wind: particles move by themselves, at about 500 m/s in air, but zigzag after billions of bumps.</li><li>Diffusion is faster when it is <b>hotter</b>, for <b>lighter</b> particles, and in gases rather than liquids.</li><li>Particles move at random; spreading out happens because bunched up is hugely unlikely.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what is pure water, and what is a mixture? Pure substances and mixtures.'
			},
			changes: ['− the tube', '+ spread-out smell particles and the three rules'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Four gases are released at the same temperature. Which one diffuses fastest? (Its particle mass is in brackets.)',
			choices: [
				{ text: 'chlorine (71)' },
				{ text: 'carbon dioxide (44)' },
				{ text: 'oxygen (32)' },
				{ text: 'hydrogen (2)', correct: true }
			],
			explain:
				'At the same temperature, lighter particles move faster, so hydrogen spreads out fastest.'
		},
		{
			kind: 'number',
			question:
				'Three particles move at random in a box. The chance that all three are in the left half at once is 1 in how many?',
			answer: 8,
			explain:
				'Each particle has a chance of $\\frac{1}{2}$, so $\\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{8}$.'
		}
	]
};

export default lesson;
