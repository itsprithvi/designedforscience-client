import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Newton's third law (the lesson id newtons-third-law is taken, so
 * this is newtons-third-law-simplified).
 * No physics kit: the horse is built from polygons and segments (body, neck
 * and head, four legs, tail), the cart from a rect and two circles, the rocket
 * from polygons with gas counters. Forces are thick arrowed segments with the
 * tail on the object they act on. Horse and cart keep their ids so they slide.
 *
 * Example numbers (labelled as examples in the text): horse 600 kg, cart
 * 400 kg, rope 500 N, road and axle drag on the cart 300 N, ground on the
 * hooves 800 N. Cart: 500 − 300 = 200 N, 200 ÷ 400 = 0.5 m/s². Horse:
 * 800 − 500 = 300 N, 300 ÷ 600 = 0.5 m/s². Together: 800 − 300 = 500 N,
 * 500 ÷ 1000 = 0.5 m/s². Arrows: 0.15 units per newton.
 * Saturn V first stage: about 34 million newtons of thrust at lift-off.
 */

type Entities = Record<string, Entity>;

const GROUND = 340;
const PER_N = 0.15;

const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent', alpha = 1) =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone, alpha });

const label = (
	x: number,
	y: number,
	s: string,
	tone: Tone,
	anchor: 'start' | 'middle' | 'end' = 'middle',
	alpha = 1
) => text(x, y, s, { size: 16, tone, anchor, alpha });

/** A horse facing right; (x, y) is the middle of its body, hooves on GROUND. */
function horse(x: number, alpha = 1): Entities {
	const y = GROUND - 80;
	const o = { tone: 'accent' as Tone, fill: 0.55, width: 2, alpha };
	return {
		hBody: polygon(
			[x - 60, y - 22, x + 50, y - 26, x + 62, y + 4, x + 50, y + 24, x - 58, y + 22],
			o
		),
		hHead: polygon(
			[
				x + 40,
				y - 20,
				x + 70,
				y - 68,
				x + 100,
				y - 62,
				x + 106,
				y - 48,
				x + 80,
				y - 44,
				x + 62,
				y + 2
			],
			o
		),
		hLeg1: segment(x - 48, y + 20, x - 52, GROUND, { width: 7, tone: 'accent', alpha }),
		hLeg2: segment(x - 32, y + 20, x - 30, GROUND, { width: 7, tone: 'accent', alpha }),
		hLeg3: segment(x + 34, y + 20, x + 32, GROUND, { width: 7, tone: 'accent', alpha }),
		hLeg4: segment(x + 50, y + 20, x + 56, GROUND, { width: 7, tone: 'accent', alpha }),
		hTail: segment(x - 60, y - 14, x - 76, y + 26, { width: 5, tone: 'accent', alpha })
	};
}

/** A cart; x is its middle. Body 160 wide, wheels on GROUND. */
function cart(x: number, alpha = 1): Entities {
	return {
		cBody: rect(x - 80, GROUND - 95, 160, 50, { tone: 'given', fill: 0.5, width: 2, alpha }),
		cW1: circle(x - 45, GROUND - 25, 25, { tone: 'ink', alpha }),
		cW2: circle(x + 45, GROUND - 25, 25, { tone: 'ink', alpha })
	};
}

const ground = (): Entities => ({
	ground: segment(30, GROUND, 770, GROUND, { width: 4, tone: 'teal' })
});

// Joined layout: cart middle 200 (120–280), horse middle 470 (410–576).
const CART_X = 200;
const HORSE_X = 470;
const ROPE = 500 * PER_N; // 75

function joined(cAlpha = 1, hAlpha = 1): Entities {
	return {
		...ground(),
		...cart(CART_X, cAlpha),
		...horse(HORSE_X, hAlpha),
		rope: segment(CART_X + 80, GROUND - 80, HORSE_X - 58, GROUND - 80, {
			width: 3,
			alpha: Math.min(cAlpha, hAlpha)
		})
	};
}

/** The pair along the rope: on the cart (forward) and on the horse (back). */
function pair(cx: number, hx: number, words: boolean): Entities {
	return {
		onCart: force(cx, 225, cx + ROPE, 225, 'blue'),
		onCartL: label(cx + ROPE / 2, 200, words ? 'horse pulls cart: 500 N' : '500 N', 'blue'),
		onHorse: force(hx, 205, hx - ROPE, 205, 'error'),
		onHorseL: label(hx - ROPE / 2, 180, words ? 'cart pulls horse: 500 N' : '500 N', 'error')
	};
}

/** Free-body views for the toggle (and steps 3, 4 and 8). */
function view(which: string): Entities {
	const isCart = which === 'cart';
	const isHorse = which === 'horse';
	const e: Entities = joined(isHorse ? 0.25 : 1, isCart ? 0.25 : 1);
	const lines = {
		cart: {
			title: 'FORCES ON THE CART (400 kg)',
			lines: ['horse pulls: 500 N forward', 'road and axles: 300 N back', 'net 200 N → 0.5 m/s²']
		},
		horse: {
			title: 'FORCES ON THE HORSE (600 kg)',
			lines: ['ground on hooves: 800 N forward', 'cart pulls: 500 N back', 'net 300 N → 0.5 m/s²']
		},
		both: {
			title: 'HORSE + CART TOGETHER (1000 kg)',
			lines: [
				'ground on hooves: 800 N forward',
				'road and axles: 300 N back',
				'net 500 N → 0.5 m/s²'
			]
		}
	};
	const v = isCart ? lines.cart : isHorse ? lines.horse : lines.both;
	e.calc = panel(30, 20, 400, v.lines, { title: v.title, size: 17, highlight: 2 });
	if (isCart) {
		e.onCart = force(CART_X, 225, CART_X + ROPE, 225, 'blue');
		e.onCartL = label(CART_X + ROPE + 8, 225, '500 N', 'blue', 'start');
	}
	if (isHorse) {
		e.onHorse = force(HORSE_X, 205, HORSE_X - ROPE, 205, 'error');
		e.onHorseL = label(HORSE_X - ROPE - 8, 205, '500 N', 'error', 'end');
	}
	if (!isHorse) {
		e.drag = force(CART_X - 80, 270, CART_X - 80 - 300 * PER_N, 270, 'error');
		e.dragL = label(CART_X - 80 - 300 * PER_N - 6, 245, '300 N', 'error', 'middle');
	}
	if (!isCart) {
		e.hoof = force(HORSE_X + 56, GROUND - 8, HORSE_X + 56 + 800 * PER_N, GROUND - 8, 'result');
		e.hoofL = label(HORSE_X + 56 + 800 * PER_N + 8, GROUND - 8, '800 N', 'result', 'start');
		e.hoofN = label(HORSE_X + 116, GROUND + 30, 'ground pushes the hooves', 'result');
	}
	if (which === 'both')
		e.inside = label((CART_X + HORSE_X) / 2 + 10, 200, 'rope pulls: inside, they cancel', 'muted');
	return e;
}

/** Common-idea tag. */
const tag = (x: number, y: number, w: number, lines: [string, string]): Entities => ({
	tagBox: rect(x, y, w, 100, { tone: 'error', fill: 0.1, width: 1.5 }),
	tagHead: text(x + w / 2, y + 20, 'COMMON IDEA', { size: 14, tone: 'error' }),
	tagA: text(x + w / 2, y + 50, lines[0], { size: 16 }),
	tagB: text(x + w / 2, y + 78, lines[1], { size: 16 })
});

// ── Step 6: walking and a rocket ────────────────────────────────────────────
function walkAndRocket(): Entities {
	const gas: Entities = {};
	const at: [number, number][] = [
		[560, 330],
		[600, 335],
		[640, 330],
		[575, 368],
		[620, 372],
		[598, 404]
	];
	at.forEach(([x, y], i) => {
		gas[`gas${i}`] = counter(x, y, { r: 10, tone: 'given', opacity: 0.6 });
	});
	return {
		floor: segment(30, 330, 380, 330, { width: 4, tone: 'teal' }),
		walker: counter(200, 280, { style: 'person', r: 50, tone: 'blue' }),
		onFoot: force(215, 318, 305, 318, 'result'),
		onFootL: label(312, 300, 'ground on you', 'result', 'start'),
		onGround: force(185, 345, 105, 345, 'muted'),
		onGroundL: label(150, 375, 'your foot on ground', 'muted'),
		walkT: text(200, 60, 'Walking', { size: 20 }),
		rocket: polygon([600, 100, 630, 150, 630, 300, 570, 300, 570, 150], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		finL: polygon([570, 260, 545, 305, 570, 300], { tone: 'muted', fill: 0.5, width: 2 }),
		finR: polygon([630, 260, 655, 305, 630, 300], { tone: 'muted', fill: 0.5, width: 2 }),
		...gas,
		onRocket: force(645, 250, 645, 160, 'result'),
		onRocketL: label(660, 180, 'gas pushes', 'result', 'start'),
		onRocketL2: label(660, 202, 'rocket up', 'result', 'start'),
		onGas: force(540, 330, 540, 400, 'muted'),
		onGasL: label(530, 355, 'rocket pushes', 'muted', 'end'),
		onGasL2: label(530, 377, 'gas down', 'muted', 'end'),
		rocketT: text(600, 60, 'Rocket', { size: 20 })
	};
}

// ── Step 7: a book on a table ───────────────────────────────────────────────
function book(): Entities {
	return {
		top: rect(80, 280, 280, 16, { tone: 'given', fill: 0.5, width: 2 }),
		legL: segment(100, 296, 100, 400, { width: 6, tone: 'given' }),
		legR: segment(340, 296, 340, 400, { width: 6, tone: 'given' }),
		floor: segment(30, 400, 400, 400, { width: 4, tone: 'teal' }),
		bk: rect(170, 240, 100, 40, { tone: 'blue', fill: 0.5, width: 2 }),
		W: force(220, 262, 220, 360, 'error'),
		WL: label(232, 340, 'weight', 'error', 'start'),
		N: force(220, 258, 220, 160, 'result'),
		NL: label(232, 180, 'table pushes up', 'result', 'start'),
		same: text(220, 110, 'Both act on the book: NOT a pair', { size: 17, tone: 'error' }),
		pairs: panel(
			430,
			130,
			340,
			[
				'Earth pulls the book down',
				'↔ the book pulls Earth up',
				'the table pushes the book up',
				'↔ the book pushes the table down'
			],
			{ title: 'THE REAL PAIRS', size: 16 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['newtons-third-law', 'free-body-diagrams', 'friction'],
	lesson: {
		id: 'newtons-third-law-simplified',
		title: 'Newton’s third law: why the horse can still pull the cart',
		summary:
			'If every push has an equal push back, how does anything ever move? The answer is one small word most people miss: “on”.',
		level: 'beginner',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what the third law really says', step: 2 },
			{ text: 'See why a force pair never cancels', step: 3 },
			{ text: 'Find what really moves the horse forward', step: 4 },
			{ text: 'Spot pairs in walking and rockets', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'The puzzle',
				chapter: 'problem',
				title: 'How can a horse pull a cart?',
				body: [
					'A horse pulls a cart. Newton’s third law says the cart pulls back on the horse just as hard, in the opposite direction.',
					'Many people then reason: <b>equal and opposite forces cancel</b>, so nothing should move. Yet horses pull carts every day. Where does the reasoning go wrong?'
				],
				changes: ['+ horse, rope and cart', '+ the pair of 500 N pulls', '+ the common idea'],
				scene: {
					entities: {
						...joined(),
						...pair(CART_X, HORSE_X, false),
						...tag(370, 30, 400, [
							'“Equal and opposite, so they cancel.',
							'How can anything move?”'
						])
					}
				}
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Two forces, two different objects',
				body: [
					'The third law: <b>when A pushes or pulls on B, B pushes or pulls on A just as hard, in the opposite direction.</b>',
					'Look at the word <i>on</i>. One force of the pair acts on the cart. The other acts on the horse. They are on <b>different objects</b>, so they can never cancel each other.'
				],
				callout: {
					kind: 'insight',
					text: 'Forces can only cancel when they act on the <b>same</b> object. The two forces of a third-law pair never do.'
				},
				changes: ['~ horse and cart pulled apart', '~ each arrow drawn on its own object'],
				scene: {
					entities: {
						...ground(),
						...cart(130),
						...horse(560),
						cBox: rect(40, 160, 190, 190, { tone: 'blue', fill: 0.04, dashed: true, width: 1.5 }),
						hBox: rect(470, 160, 210, 190, { tone: 'error', fill: 0.04, dashed: true, width: 1.5 }),
						onCart: force(130, 225, 130 + ROPE, 225, 'blue'),
						onCartL: label(135, 140, 'on the cart', 'blue'),
						onHorse: force(560, 205, 560 - ROPE, 205, 'error'),
						onHorseL: label(575, 140, 'on the horse', 'error'),
						mid: text(350, 255, 'same size,', { size: 17 }),
						mid2: text(350, 282, 'opposite way', { size: 17 }),
						title: text(400, 50, 'A pair of forces acts on two different objects', {
							size: 20,
							tone: 'result'
						})
					}
				}
			},
			{
				short: 'The cart alone',
				chapter: 'derive',
				title: 'Look at the cart on its own',
				body: [
					'To see if something speeds up, add up only the forces <b>on it</b>. On the cart: the horse pulls 500 N forward, the road and axles drag 300 N back.',
					'Net force: 200 N forward. For a 400 kg cart, $a = 200 \\div 400 = 0.5$ m/s². It speeds up. (These are example numbers.)'
				],
				changes: ['~ horse faded: we look at the cart only', '+ drag on the cart', '+ the sum'],
				scene: { entities: view('cart') }
			},
			{
				short: 'The horse alone',
				chapter: 'derive',
				title: 'What pushes the horse forward?',
				body: [
					'On the horse: the cart pulls it 500 N back. So something must push it forward harder. It is <b>the ground</b>.',
					'The horse’s hooves push the ground backwards, and by the third law the ground pushes the hooves forward, here with 800 N. Net: 300 N forward, so the 600 kg horse also speeds up at 0.5 m/s².'
				],
				changes: ['~ cart faded, horse shown', '+ ground on the hooves'],
				scene: { entities: view('horse') }
			},
			{
				short: 'Pick an object',
				chapter: 'explore',
				title: 'Choose what you look at',
				body: [
					'Switch between the cart, the horse and both together. Each time, add only the forces on what you chose.',
					'Taken together, the rope’s two pulls are both <i>inside</i> the horse-plus-cart, so they do cancel there. What is left is the ground’s 800 N forward and the 300 N drag: 500 N on 1000 kg, again 0.5 m/s².'
				],
				changes: ['+ a toggle: cart, horse or both'],
				interact: {
					kind: 'toggle',
					key: 'on',
					label: 'Forces on',
					value: 'both',
					options: [
						{ value: 'cart', label: 'The cart' },
						{ value: 'horse', label: 'The horse' },
						{ value: 'both', label: 'Both together' }
					]
				},
				scene: { entities: view('both') },
				live: (vars) => ({ scene: { entities: view(String(vars.on)) } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Walking and rockets',
				body: [
					'Every step you take, your foot pushes the ground backwards, and <b>the ground pushes you forward</b>. On slippery ice the ground can push back only weakly, so it is hard to get going.',
					'A rocket pushes hot gas down, and the gas pushes the rocket up. It needs no air to push against, so it works in space. The Saturn V Moon rocket’s first stage pushed with about 34 million newtons.'
				],
				changes: ['− horse and cart', '+ a walker', '+ a rocket'],
				scene: { entities: walkAndRocket() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Two mix-ups to drop',
				body: [
					'A book rests on a table. Its weight and the table’s push are equal and opposite, but they are <b>not</b> a third-law pair: both act on the book. Each has its own partner.',
					'When a small car hits a big truck, both feel <b>the same size force</b>. The car is hurt more because its smaller mass gets a bigger change of speed.'
				],
				callout: {
					kind: 'warn',
					text: 'The third-law pair never cancels: its forces act on different objects. And “equal and opposite” does not mean “a third-law pair”: check that the two forces act on two different objects.'
				},
				changes: ['− walker and rocket', '+ a book on a table', '+ the real pairs'],
				scene: { entities: book() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>If A pushes B, B pushes A just as hard the opposite way.</li><li>The two forces act on different objects, so they never cancel each other.</li><li>To see if something speeds up, add only the forces on it.</li><li>The horse, the walker and a car move because the ground pushes them forward.</li></ul>'
				],
				changes: ['+ horse and cart, all outside forces'],
				scene: { entities: view('both') }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A horse pulls a cart forward, and the cart pulls back on the horse just as hard. Why can they still speed up?',
				choices: [
					{ text: 'The horse pulls slightly harder than the cart pulls back' },
					{ text: 'The two forces act on different objects, so they don’t cancel', correct: true },
					{ text: 'The third law only works when things are not moving' },
					{ text: 'The cart’s pull disappears once it starts rolling' }
				],
				explain:
					'One force is on the cart and one is on the horse; whether each speeds up depends on all the forces on that one object.'
			},
			{
				kind: 'choice',
				question: 'A small car and a big truck crash head-on. Which one feels the bigger force?',
				choices: [
					{ text: 'The truck, because it is heavier' },
					{ text: 'The car, because it is lighter' },
					{ text: 'Whichever was going faster' },
					{ text: 'Neither: the forces are the same size', correct: true }
				],
				explain:
					'The forces are a third-law pair, so they are equal; the car changes speed more because its mass is smaller.'
			},
			{
				kind: 'choice',
				question: 'You start walking forward from standing still. What pushes you forward?',
				choices: [
					{ text: 'The ground, pushing forward on your foot', correct: true },
					{ text: 'Your leg muscles, pushing on your own body' },
					{ text: 'The air behind you' }
				],
				explain:
					'Your foot pushes the ground backwards, and the ground pushes your foot forward: that outside force is what speeds you up.'
			}
		]
	}
};

export default study;
