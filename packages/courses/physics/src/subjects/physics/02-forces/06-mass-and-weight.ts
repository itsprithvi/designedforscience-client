import type { Entity, Tone } from '@dfs/engine';
import {
	balance,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/06-mass-and-weight.md
 * No physics kit yet: the astronaut is a `person` counter (astE on Earth, astM
 * on the Moon, ast alone in step 5), a force is a thick `segment` with an
 * arrow head whose tail sits on the object, the spring is an open zigzag
 * polygon and the wheeled boards are rects with circle wheels. The Earth and
 * Moon halves keep their ids in steps 1, 2 and 4; the table keeps its id
 * from step 7 to the recap.
 *
 * Numbers: W = m × g. 60 kg: Earth 588 N, Moon 96 N, Mars 222 N (96 ÷ 588 ≈ 1/6).
 * 60 N push on 60 kg → 1 m/s². Balls: 1 kg 9.8 N, 2 kg 19.6 N, both 9.8 m/s².
 * Rice 2 kg: 19.6 N on Earth, 3.2 N on the Moon (a kg-marked spring scale
 * would read 3.2 ÷ 9.8 = 0.33 kg). 50 kg person: 490 N.
 * Scales: 0.3 units per newton for her weight, 5 per newton for the balls and
 * for the spring's stretch.
 */

type Entities = Record<string, Entity>;

const G_EARTH = 9.8;
const G_MOON = 1.6;
const G_MARS = 3.7;
const MASS = 60;
const W_PER_N = 0.3; // scene units per newton for her weight arrow

/** 588, 96, 222: rounded to 0.1 N so float noise never shows. */
const weight = (m: number, g: number) => Math.round(m * g * 10) / 10;
const ms2 = (g: number) => `${g} m/s²`;

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

// ── Steps 1, 2 and 4: Earth and Moon side by side ───────────────────────────
const GROUND = 270;
const STAND = GROUND - 28; // astronaut centre when standing on the ground
const ON_BOARD = GROUND - 40; // astronaut centre when on a wheeled board

type Side = 'E' | 'M';
const SIDE: Record<Side, { ox: number; name: string; tone: Tone; r: number }> = {
	E: { ox: 0, name: 'Earth', tone: 'teal', r: 22 },
	M: { ox: 400, name: 'Moon', tone: 'muted', r: 16 }
};

interface HalfOpts {
	/** Info lines under the ground: [text, tone]. */
	info: [string, Tone][];
	board?: boolean;
	g?: number;
	/** Weight in newtons to draw as an arrow. */
	w?: number;
}

function half(s: Side, o: HalfOpts): Entities {
	const { ox, name, tone, r } = SIDE[s];
	const ax = ox + 150;
	const ay = o.board ? ON_BOARD : STAND;
	const e: Entities = {
		[`planet${s}`]: circle(ox + 70, 80, r, { tone: s === 'E' ? 'blue' : 'muted', filled: true }),
		[`name${s}`]: text(ox + 102, 80, name, { size: 18, anchor: 'start' }),
		[`ground${s}`]: segment(ox + 50, GROUND, ox + 350, GROUND, { width: 4, tone }),
		[`ast${s}`]: counter(ax, ay, { r: 28, style: 'person', tone: 'accent' })
	};
	if (o.g !== undefined)
		e[`g${s}`] = text(ox + 102, 110, `$g$ = ${ms2(o.g)}`, {
			size: 16,
			anchor: 'start',
			tone: 'muted',
			bold: false
		});
	if (o.board) {
		e[`board${s}`] = rect(ax - 40, GROUND - 12, 80, 6, { tone: 'given', fill: 0.6, width: 1.5 });
		e[`wheel${s}1`] = circle(ax - 28, GROUND - 3, 3, { filled: true });
		e[`wheel${s}2`] = circle(ax + 28, GROUND - 3, 3, { filled: true });
		e[`push${s}`] = force(ax, ay, ax + 60, ay);
		e[`push${s}L`] = text(ax + 70, ay, '60 N', { size: 16, anchor: 'start', tone: 'accent' });
	}
	if (o.w !== undefined && o.w > 0) e[`w${s}`] = force(ax, ay, ax, ay + o.w * W_PER_N, 'result');
	o.info.forEach(([t, tn], i) => {
		e[`info${s}${i}`] = text(ox + 200, GROUND + 34 + i * 30, t, {
			size: 17,
			anchor: 'start',
			tone: tn
		});
	});
	return e;
}

const divider = () => segment(400, 60, 400, 420, { width: 1.5, dashed: true, tone: 'muted' });

function lighter(): Entities {
	return {
		divider: divider(),
		...half('E', { info: [['mass: 60 kg', 'given']] }),
		...half('M', {
			info: [
				['mass: ?', 'unknown'],
				['weight: ?', 'unknown']
			]
		}),
		q: text(400, 30, 'What changes on the Moon?', { size: 22, tone: 'unknown' })
	};
}

function massStays(): Entities {
	const info: [string, Tone][] = [
		['mass: 60 kg', 'given'],
		['$a$ = 1 m/s²', 'accent']
	];
	return {
		divider: divider(),
		...half('E', { info, board: true }),
		...half('M', { info, board: true })
	};
}

const W_EARTH = weight(MASS, G_EARTH); // 588
const W_MOON = weight(MASS, G_MOON); // 96

function onTheMoon(revealed: boolean) {
	return {
		scene: {
			entities: {
				divider: divider(),
				...half('E', {
					g: G_EARTH,
					w: W_EARTH,
					info: [
						['mass: 60 kg', 'given'],
						[`weight: ${W_EARTH} N`, 'result']
					]
				}),
				...half('M', {
					g: G_MOON,
					w: revealed ? W_MOON : undefined,
					info: revealed
						? [
								['mass: 60 kg', 'given'],
								[`weight: ${W_MOON} N`, 'result']
							]
						: [
								['mass: ?', 'unknown'],
								['weight: ?', 'unknown']
							]
				})
			}
		},
		metrics: { m: `${MASS} kg`, g: ms2(G_MOON), W: revealed ? `${W_MOON} N` : '?' }
	};
}

// ── Step 3: two falling balls ───────────────────────────────────────────────
const BALL_PER_N = 5;
function fallingBalls(): Entities {
	const e: Entities = {};
	(
		[
			[1, 140, 20],
			[2, 290, 26]
		] as const
	).forEach(([kg, x, r], i) => {
		const w = weight(kg, G_EARTH);
		e[`ball${i}`] = counter(x, 120, { r, tone: 'given' });
		e[`ballM${i}`] = text(x - r - 10, 120, `${kg} kg`, { size: 16, anchor: 'end' });
		e[`bw${i}`] = force(x, 120, x, 120 + w * BALL_PER_N, 'result');
		e[`bwL${i}`] = text(x + 12, 112 + w * BALL_PER_N, `${w} N`, {
			size: 16,
			anchor: 'start',
			tone: 'result'
		});
	});
	e.both = text(215, 300, `both fall at ${ms2(G_EARTH)}`, { size: 18 });
	e.why = panel(
		390,
		50,
		385,
		[
			'Falling: the only force is $W$',
			'Free fall: $a = g = 9.8\\ \\text{m/s}^2$',
			'$F = m \\times a$ becomes $W = m \\times g$',
			'1 kg: $1 \\times 9.8 = 9.8$ N',
			`her: $60 \\times 9.8 = ${W_EARTH}$ N`
		],
		{ title: 'Why W = mg', size: 16, highlight: 2 }
	);
	return e;
}

// ── Step 5: planet hopping ──────────────────────────────────────────────────
type Place = 'earth' | 'moon' | 'mars' | 'space';
const PLACES: Record<Place, { name: string; g: number; tone: Tone }> = {
	earth: { name: 'Earth', g: G_EARTH, tone: 'teal' },
	moon: { name: 'Moon', g: G_MOON, tone: 'muted' },
	mars: { name: 'Mars', g: G_MARS, tone: 'error' },
	space: { name: 'Deep space', g: 0, tone: 'muted' }
};

function hop(p: Place) {
	const { name, g, tone } = PLACES[p];
	const W = weight(MASS, g);
	const e: Entities = {};
	if (p === 'space') {
		e.ast = counter(220, 200, { r: 28, style: 'person', tone: 'accent' });
		e.float = text(220, 260, 'floating', { size: 16, tone: 'muted', bold: false });
		e.card = panel(430, 120, 340, ['$g \\approx 0$', '$W \\approx 0$ N', 'mass: 60 kg'], {
			title: name,
			size: 18
		});
	} else {
		e.ground = segment(60, GROUND, 380, GROUND, { width: 4, tone });
		e.ast = counter(220, STAND, { r: 28, style: 'person', tone: 'accent' });
		e.w = force(220, STAND, 220, STAND + W * W_PER_N, 'result');
		e.wL = text(262, STAND + W * W_PER_N - 8, `${W} N`, {
			size: 16,
			anchor: 'start',
			tone: 'result'
		});
		e.card = panel(
			430,
			120,
			340,
			[`$g$ = ${ms2(g)}`, `$W = 60 \\times ${g} = ${W}$ N`, 'mass: 60 kg'],
			{ title: name, size: 18 }
		);
	}
	return {
		scene: { entities: e },
		metrics:
			p === 'space'
				? { m: `${MASS} kg`, g: '≈ 0 m/s²', W: '≈ 0 N' }
				: { m: `${MASS} kg`, g: ms2(g), W: `${W} N` }
	};
}

// ── Step 6: balance and spring scale ────────────────────────────────────────
const RICE = 2;
const SPRING_X = 600;
const SPRING_TOP = 60;
const SPRING_PER_N = 5;

/** Zigzag spring from y0 to y1 at x. */
function spring(x: number, y0: number, y1: number) {
	const pts = [x, y0, x, y0 + 8];
	const n = 12;
	const top = y0 + 8;
	const bot = y1 - 8;
	for (let i = 1; i < n; i++) {
		const y = top + ((bot - top) * i) / n;
		pts.push(x + (i % 2 ? 12 : -12), Number(y.toFixed(1)));
	}
	pts.push(x, bot, x, y1);
	return polygon(pts, { open: true, tone: 'given', width: 2 });
}

function instruments(onMoon: boolean) {
	const g = onMoon ? G_MOON : G_EARTH;
	const W = weight(RICE, g);
	const end = SPRING_TOP + 40 + W * SPRING_PER_N; // bottom of the spring
	return {
		scene: {
			entities: {
				head: text(400, 28, onMoon ? 'On the Moon' : 'On Earth', { size: 22 }),
				bal: balance(255, 150, RICE, RICE, {
					w: 280,
					leftItems: 1,
					rightItems: 2,
					leftTone: 'teal',
					leftLabel: 'rice 2 kg',
					rightLabel: '2 × 1 kg',
					sign: false
				}),
				balL: text(255, 345, 'balance: compares masses', { size: 16, tone: 'muted' }),
				bar: segment(SPRING_X - 70, SPRING_TOP, SPRING_X + 70, SPRING_TOP, {
					width: 5,
					tone: 'muted'
				}),
				spring: spring(SPRING_X, SPRING_TOP, end),
				hook: segment(SPRING_X, end, SPRING_X, end + 10, { width: 2 }),
				bag: rect(SPRING_X - 35, end + 10, 70, 44, { tone: 'teal', fill: 0.5, width: 2 }),
				bagM: text(SPRING_X, end + 32, '2 kg', { size: 15 }),
				read: text(SPRING_X + 48, end + 32, `${W} N`, {
					size: 18,
					anchor: 'start',
					tone: 'result'
				}),
				springL: text(SPRING_X, 345, 'spring scale: measures the pull', {
					size: 16,
					tone: 'muted'
				})
			}
		},
		metrics: { m: `${RICE} kg`, g: ms2(g), W: `${W} N` }
	};
}

// ── Steps 7 and 8: mass vs weight ───────────────────────────────────────────
const compare = () =>
	table(
		30,
		40,
		[
			['', 'Mass', 'Weight'],
			['What it is', 'amount of matter', 'pull of gravity'],
			['Unit', 'kilogram (kg)', 'newton (N)'],
			['Measured by', 'a balance', 'a spring scale'],
			['On the Moon', 'the same', 'about 6 times less']
		],
		{ colW: [140, 180, 200], rowH: 44, size: 16 }
	);

const PERSON = 50;
const bathroom = (): Entities => ({
	compare: compare(),
	person: counter(670, 180, { r: 40, style: 'person', tone: 'accent' }),
	scale: rect(610, 220, 120, 34, { tone: 'given', fill: 0.3, width: 2 }),
	scaleR: text(670, 237, `${PERSON} kg`, { size: 16 }),
	note1: text(670, 290, `feels a push of ${weight(PERSON, G_EARTH)} N`, {
		size: 15,
		tone: 'muted',
		bold: false
	}),
	note2: text(670, 316, `shows ${weight(PERSON, G_EARTH)} ÷ 9.8 = ${PERSON} kg`, {
		size: 15,
		tone: 'muted',
		bold: false
	})
});

const lesson: LessonInput = {
	id: 'mass-and-weight',
	title: 'Mass and weight are not the same',
	summary:
		'An astronaut is far lighter on the Moon, yet there is exactly as much of her. Find out what changes, what doesn’t, and why your bathroom scale would be wrong there.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['newtons-second-law', 'free-fall'],
	metrics: [
		{ key: 'm', label: 'Mass' },
		{ key: 'g', label: 'g' },
		{ key: 'W', label: 'Weight' }
	],
	goals: [
		{ text: 'Say what mass is, and why it is the same everywhere', step: 2 },
		{ text: 'Find weight with $W = m \\times g$', step: 3 },
		{ text: 'Work out a weight on the Moon', step: 4 },
		{ text: 'Explain why a balance and a spring scale disagree on the Moon', step: 6 },
		{ text: 'Use kilograms for mass and newtons for weight', step: 7 }
	],
	steps: [
		{
			short: 'Lighter on the Moon',
			chapter: 'problem',
			title: 'Is she lighter on the Moon?',
			body: [
				'An astronaut has a mass of 60 kg on Earth. She flies to the Moon, where she can jump about six times higher than at home.',
				'Is there less of her on the Moon? What is her <b>mass</b> there, and what is her <b>weight</b>? To answer, you need to see that these are two different things.'
			],
			changes: ['+ astronaut on Earth and on the Moon', '+ the question'],
			metrics: { m: '60 kg', g: '?', W: '?' },
			scene: { entities: lighter() }
		},
		{
			short: 'Mass stays',
			chapter: 'insight',
			title: 'Mass: how much stuff, how hard to speed up',
			body: [
				'<b>Mass</b> is the amount of matter in something, measured in kilograms (kg). It is also the $m$ in $F = m \\times a$: how hard the object is to speed up.',
				'Give her the same 60 N push on smooth wheels, on Earth or on the Moon: $a = 60 \\div 60 = 1$ m/s² both times. She is exactly as hard to get moving. Her mass goes wherever she goes: <b>60 kg everywhere</b>.'
			],
			changes: ['− the question', '+ a 60 N push on each', '~ Moon: mass 60 kg'],
			metrics: { m: '60 kg', g: '?', W: '?' },
			scene: { entities: massStays() }
		},
		{
			short: 'Where W = mg comes from',
			chapter: 'derive',
			title: 'Weight is gravity’s pull: $W = m \\times g$',
			body: [
				'<b>Weight</b> is the pull of gravity on an object. It is a force, so it is measured in newtons (N).',
				`In free fall, the only force on a stone is its weight, and every object falls with $a = g = 9.8$ m/s². Put that into $F = m \\times a$: <b>$W = m \\times g$</b>. A 1 kg mass weighs 9.8 N, and the astronaut weighs $60 \\times 9.8 = ${W_EARTH}$ N on Earth.`,
				'This is why heavy things don’t fall faster. Twice the mass has twice the weight, but it is also twice as hard to speed up: $19.6 \\div 2 = 9.8$ m/s², the same as $9.8 \\div 1$.'
			],
			callout: {
				kind: 'concept',
				text: 'So $g$ has two meanings that are really one: the acceleration of a falling object, 9.8 m/s², and the pull on every kilogram, 9.8 N/kg. The units are the same: N/kg = (kg × m/s²) ÷ kg = m/s².'
			},
			changes: ['− Earth and Moon', '+ two falling balls with weight arrows', '+ the derivation'],
			metrics: { m: '60 kg', g: ms2(G_EARTH), W: `${W_EARTH} N` },
			scene: { entities: fallingBalls() }
		},
		{
			short: 'On the Moon',
			chapter: 'predict',
			title: 'Her mass and weight on the Moon',
			body: [
				'The Moon is much smaller than Earth, so it pulls less hard: on the Moon, $g = 1.6$ m/s². What are the astronaut’s mass and weight there?'
			],
			revealBody: [
				`Her mass is still <b>60 kg</b>: the same amount of her. Her weight is $W = 60 \\times 1.6 = $ <b>${W_MOON} N</b>, about one sixth of the ${W_EARTH} N she weighs on Earth.`,
				'The same legs push off with the same force, but the Moon pulls her back far less. That is why she can jump about six times higher.'
			],
			callout: {
				kind: 'warn',
				text: 'The Moon does have gravity, only weaker. It has no air, but air has nothing to do with gravity. With no gravity at all, she would float off at the first step.'
			},
			changes: [
				'− falling balls',
				'+ Earth and Moon with her weight arrow',
				'~ (after you answer) + her weight on the Moon'
			],
			metrics: onTheMoon(false).metrics,
			predict: {
				question: 'On the Moon, her mass and weight are…',
				choices: [
					{ text: 'mass 60 kg, weight 96 N', correct: true },
					{
						text: 'mass 10 kg, weight 96 N',
						hint: 'None of her has gone anywhere. The same amount of matter means the same mass. Only the pull on it changes.'
					},
					{
						text: 'mass 60 kg, weight 588 N',
						hint: 'Weight is the pull of gravity, and the Moon pulls less hard than Earth. Use W = m × g with g = 1.6 m/s².'
					},
					{
						text: 'mass 0 kg, weight 0 N: there’s no gravity on the Moon',
						hint: 'The Moon does pull: that’s why astronauts land back on it after every jump. And she is still all there, so her mass can’t be 0.'
					}
				]
			},
			scene: onTheMoon(false).scene,
			live: ({ revealed }) => onTheMoon(revealed === true)
		},
		{
			short: 'Planet hopping',
			chapter: 'explore',
			title: 'Same mass, different weight',
			body: [
				'Take her on a trip. Her mass is 60 kg everywhere. Her weight depends on how hard the place she stands on pulls: <b>$W = m \\times g$</b>, with a different $g$ in each place.',
				'Far out in space, a long way from any planet or star, there is almost nothing to pull her. Her weight is almost 0, but her mass is still 60 kg.'
			],
			callout: {
				kind: 'insight',
				text: 'Floating in deep space, she is still hard to push: a 60 N push still gives her only 1 m/s². Weight can vanish; mass can’t.'
			},
			changes: ['− the side-by-side view', '+ one astronaut', '+ choice of place'],
			metrics: hop('earth').metrics,
			interact: {
				kind: 'toggle',
				key: 'place',
				label: 'Place',
				value: 'earth',
				options: [
					{ value: 'earth', label: 'Earth' },
					{ value: 'moon', label: 'Moon' },
					{ value: 'mars', label: 'Mars' },
					{ value: 'space', label: 'Deep space' }
				]
			},
			scene: hop('earth').scene,
			live: (v) => {
				const k = String(v.place);
				return hop(k === 'moon' || k === 'mars' || k === 'space' ? k : 'earth');
			}
		},
		{
			short: 'Balance or spring?',
			chapter: 'explore',
			title: 'A balance and a spring scale on the Moon',
			body: [
				'Switch between Earth and the Moon. A <b>balance</b> compares the weight of the rice with the weight of known masses. On the Moon both sides get lighter by the same amount, so it stays level: still 2 kg. A balance measures <b>mass</b>.',
				'A <b>spring scale</b> measures the pull itself. On the Moon the pull is smaller, so the spring stretches less: 3.2 N instead of 19.6 N. A spring scale measures <b>weight</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A spring scale marked in kilograms would read about 0.33 kg for the 2 kg bag on the Moon ($3.2 \\div 9.8$). Its kg marks are only right where $g = 9.8$ m/s².'
			},
			changes: [
				'− astronaut',
				'+ balance and spring scale with 2 kg of rice',
				'+ Earth / Moon switch'
			],
			metrics: instruments(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'Where',
				value: 'earth',
				options: [
					{ value: 'earth', label: 'On Earth' },
					{ value: 'moon', label: 'On the Moon' }
				]
			},
			scene: instruments(false).scene,
			live: (v) => instruments(String(v.where) === 'moon')
		},
		{
			short: 'Kilograms or newtons',
			chapter: 'insight',
			title: '“I weigh 50 kg”: what it really means',
			body: [
				'In everyday speech, “weight” usually means mass. A bathroom scale feels how hard you push down on it, in newtons, then divides by 9.8 and shows kilograms.',
				'So “I weigh 50 kg” means <b>my mass is 50 kg</b>. In physics, your weight is $50 \\times 9.8 = 490$ N.'
			],
			callout: {
				kind: 'warn',
				text: 'Weight is a force, so it is always in newtons. Mass is in kilograms. If you write “weight = 50 kg” in a physics answer, the unit tells you that you mean mass.'
			},
			changes: ['− balance and spring scale', '+ mass vs weight table', '+ bathroom scale'],
			metrics: { m: '50 kg', g: ms2(G_EARTH), W: `${weight(PERSON, G_EARTH)} N` },
			scene: { entities: bathroom() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mass</b> is the amount of matter, in kg. It is the same everywhere.</li><li><b>Weight</b> is the pull of gravity, a force in newtons: $W = m \\times g$.</li><li>On Earth $g = 9.8$ m/s², so 1 kg weighs 9.8 N. On the Moon $g = 1.6$ m/s².</li><li>A balance measures mass; a spring scale measures weight.</li><li>Heavy and light objects fall together: twice the weight, but twice the mass to speed up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why does a box slide to a stop, and why do heavy boxes grip the floor harder? Friction.'
			},
			changes: ['− bathroom scale', '+ recap card'],
			metrics: { m: '60 kg', g: ms2(G_EARTH), W: `${W_EARTH} N` },
			scene: {
				entities: {
					compare: compare(),
					rules: panel(
						30,
						285,
						520,
						[
							'$W = m \\times g$',
							'Earth: $g = 9.8$ m/s²    Moon: $g = 1.6$ m/s²',
							'Mass in kg, weight in N'
						],
						{ title: 'Rules', size: 17, lineH: 30 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What does a 5 kg bag of rice weigh on Earth, in newtons? (Use $g = 9.8$ m/s².)',
			answer: 49,
			unit: 'N',
			explain: '$W = m \\times g = 5 \\times 9.8 = 49$ N.'
		},
		{
			kind: 'number',
			question:
				'A 30 kg rover is taken to the Moon, where $g = 1.6$ m/s². What is its weight there, in newtons?',
			answer: 48,
			unit: 'N',
			explain: '$W = 30 \\times 1.6 = 48$ N. Its mass is still 30 kg.'
		},
		{
			kind: 'choice',
			question: 'You take 1 kg of sugar to the Moon. What do a balance and a spring scale show?',
			choices: [
				{ text: 'Both still show 1 kg' },
				{ text: 'The balance shows 1 kg; the spring scale shows less', correct: true },
				{ text: 'Both show less' },
				{ text: 'The spring scale shows 1 kg; the balance shows less' }
			],
			explain:
				'A balance compares masses, so the Moon’s weaker pull affects both pans. A spring scale measures the weaker pull.'
		}
	]
};

export default lesson;
