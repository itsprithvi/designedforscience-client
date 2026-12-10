import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import {
	circle,
	counter,
	grid,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/03-solids-liquids-gases.md
 * Drawing style from what-is-chemistry: a glass you can see on the left, its
 * particles (particleBox, heat 0 / 1 / 2) beside it. Water is blue; air is a
 * very faint grey fill.
 *
 * Numbers (python3): liquid nitrogen → gas about 692 × the space (about
 * 700 ×); 28 × 25 = 700 squares. 1 L of air ≈ 1.2 g; one pump stroke
 * ≈ 0.4 L ≈ 0.48 g ≈ 0.5 g. Classroom 8 × 6 × 3 m = 144 m³ → 173 kg.
 */

type Entities = Record<string, Entity>;
type State = 'solid' | 'liquid' | 'gas';

const SAND = '#d9b36a';
const STEEL = 'muted' as const;
const AFTER3 = { shape: 'solid only', volume: 'solid, liquid', squash: 'gas only' };

// ── Step 1 ──────────────────────────────────────────────────────────────────
const COL_X = [160, 400, 640];

function tipThemOut(): Entities {
	const out: Entities = {
		j0: glass('jar', 160, 200),
		block: rect(138, 146, 44, 50, { tone: STEEL, fill: 0.7, width: 2 }),
		j1: glass('jar', 400, 200, { fill: 0.5, liquid: 'blue' }),
		j2: glass('jar', 640, 200, { fill: 1, liquid: 'muted', liquidAlpha: 0.1, stopper: true }),
		l0: text(210, 120, 'Steel block', { size: 17, anchor: 'start' }),
		l1: text(450, 120, 'Water', { size: 17, anchor: 'start' }),
		l2: text(690, 120, 'Air', { size: 17, anchor: 'start' })
	};
	COL_X.forEach((x, i) => {
		out[`a${i}`] = segment(x, 214, x, 262, { arrow: 'end', width: 3, tone: 'accent' });
		out[`b${i}`] = glass('beaker', x, 390, { w: 160, h: 110 });
		out[`q${i}`] = text(x, 345, '?', { size: 40, tone: 'unknown' });
	});
	return out;
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
const STATES: Record<
	State,
	{ title: string; lines: string[]; metrics: Record<string, string>; heat: number }
> = {
	solid: {
		title: 'Solid',
		lines: ['Fixed places', 'Vibrate on the spot', 'Own shape', 'Own volume'],
		metrics: { shape: 'yes', volume: 'yes', squash: 'hardly' },
		heat: 0
	},
	liquid: {
		title: 'Liquid',
		lines: ['Touching', 'Slide past each other', 'Shape of container', 'Own volume'],
		metrics: { shape: 'no', volume: 'yes', squash: 'hardly' },
		heat: 1
	},
	gas: {
		title: 'Gas',
		lines: ['Far apart', 'Fly about and bounce', 'Fills its container', 'Squashes easily'],
		metrics: { shape: 'no', volume: 'no', squash: 'yes' },
		heat: 2
	}
};

function threeStates(state: State) {
	const s = STATES[state];
	const out: Entities = {
		cup: glass('beaker', 170, 360, {
			w: 160,
			h: 200,
			fill: state === 'liquid' ? 0.4 : state === 'gas' ? 1 : 0,
			liquid: state === 'gas' ? 'muted' : 'blue',
			liquidAlpha: state === 'gas' ? 0.1 : 0.35
		}),
		box: particleBox(300, 100, 220, 240, {
			n: 24,
			r: 11,
			heat: s.heat,
			tone: 'blue',
			seed: 4,
			lid: state === 'gas',
			arrows: true,
			phase: s.heat * 0.3
		}),
		boxL: text(410, 80, s.title, { size: 22 }),
		facts: panel(550, 100, 220, s.lines, { title: s.title, size: 15 })
	};
	if (state === 'solid') out.block = rect(130, 250, 80, 108, { tone: STEEL, fill: 0.7, width: 2 });
	return { scene: { entities: out }, metrics: { ...s.metrics, air: '?' } };
}

// ── Step 3 ──────────────────────────────────────────────────────────────────
function whyTable(): Entities {
	return {
		props: table(
			75,
			110,
			[
				['State', 'Particles', 'So it…'],
				['Solid', 'packed in fixed places', 'keeps its shape and volume'],
				['Liquid', 'touching, free to slide', 'flows, keeps its volume'],
				['Gas', 'far apart, flying about', 'fills any space, squashes']
			],
			{ colW: [110, 250, 290], rowH: 46, header: true, size: 16 }
		),
		pull: text(
			400,
			350,
			'Particles pull on their neighbours: strongly in a solid, weakly in a gas',
			{
				size: 16
			}
		)
	};
}

// ── Step 4: sand ────────────────────────────────────────────────────────────
function sand(revealed: boolean): Entities {
	const out: Entities = {
		jar: glass('beaker', 190, 340, { w: 150, h: 160, solid: 0.5, solidColor: SAND }),
		jarL: text(190, 372, 'sand takes its jar’s shape', { size: 17 }),
		heap: polygon([450, 340, 710, 340, 580, 215], { tone: 'given', fill: 0.6, width: 2 }),
		heapL: text(580, 372, 'poured on a table', { size: 17 })
	};
	if (revealed) {
		out.zoom = segment(580, 225, 585, 190, { dashed: true, width: 1.5, tone: 'muted' });
		out.mag = circle(590, 120, 66, { tone: 'ink' });
		for (let i = 0; i < 12; i++)
			out[`g${i}`] = counter(
				560 + 20 * (i % 4) + (Math.floor(i / 4) % 2 ? 6 : -4),
				100 + 20 * Math.floor(i / 4),
				{
					r: 9,
					tone: 'given'
				}
			);
		out.magL = text(440, 110, 'one grain:', { size: 16, anchor: 'end' });
		out.magL2 = text(440, 134, 'particles in fixed places', {
			size: 16,
			anchor: 'end',
			bold: false
		});
	}
	return out;
}

// ── Step 5: room in a gas ───────────────────────────────────────────────────
function roomInGas(): Entities {
	return {
		squares: grid(50, 90, 25, 28, { cell: 11, shaded: [0], tone: 'given' }),
		top: text(204, 68, '700 squares', { size: 17, tone: 'accent' }),
		key: text(50, 395, 'One square: the space the particles really fill', {
			size: 15,
			anchor: 'start'
		}),
		work: panel(
			400,
			110,
			370,
			[
				'Liquid nitrogen boils into a gas',
				'The gas takes about 700 × the space',
				'So particles fill about 1/700 of a gas',
				'The rest is empty space'
			],
			{ title: 'Squash a gas', size: 16, highlight: 3 }
		)
	};
}

// ── Step 6: weigh the air ───────────────────────────────────────────────────
function football(strokes: number) {
	const n = Math.max(0, Math.min(10, Math.round(strokes)));
	const added = 0.5 * n;
	return {
		scene: {
			entities: {
				ball: circle(260, 222, 80, { tone: 'ink' }),
				patch: polygon([260, 196, 285, 214, 275, 243, 245, 243, 235, 214], {
					tone: 'ink',
					fill: 0.8,
					width: 1.5
				}),
				scale: rect(150, 305, 220, 45, { tone: 'muted', fill: 0.3, width: 2 }),
				reading: text(260, 328, `${(420 + added).toFixed(1)} g`, { size: 20, tone: 'accent' }),
				barrel: rect(560, 170, 40, 170, { fill: 0, width: 2.5 }),
				rod: segment(580, 170, 580, 140, { width: 4 }),
				handle: segment(540, 140, 620, 140, { width: 7 }),
				hose: segment(560, 330, 338, 240, { width: 3, tone: 'muted' }),
				count: text(580, 385, `Strokes: ${n}`, { size: 18 })
			}
		},
		metrics: { ...AFTER3, air: `${added.toFixed(1)} g` }
	};
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const rows: [State, number, string][] = [
		['solid', 50, 'keeps shape and volume'],
		['liquid', 300, 'keeps volume, flows'],
		['gas', 550, 'fills any space']
	];
	const out: Entities = {};
	rows.forEach(([state, x, note], i) => {
		out[`m${i}`] = particleBox(x, 110, 200, 170, {
			n: 18,
			r: 9,
			heat: STATES[state].heat,
			tone: 'blue',
			seed: 5,
			lid: state === 'gas',
			arrows: true
		});
		out[`n${i}`] = text(x + 100, 310, STATES[state].title, { size: 18 });
		out[`d${i}`] = text(x + 100, 335, note, { size: 16, bold: false });
	});
	out.all = text(400, 400, 'Same particles. Only the arrangement and movement change.', {
		size: 18
	});
	return out;
}

const lesson: LessonInput = {
	id: 'solids-liquids-gases',
	title: 'Solids, liquids and gases',
	summary:
		'A steel block keeps its shape, water takes the shape of its glass, and air fills any room. Same kind of particles, three ways to behave.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['particles-everywhere'],
	metrics: [
		{ key: 'shape', label: 'Own shape?' },
		{ key: 'volume', label: 'Fixed volume?' },
		{ key: 'squash', label: 'Squashes?' },
		{ key: 'air', label: 'Air pumped in' }
	],
	goals: [
		{
			text: 'Describe how particles are arranged and move in a solid, a liquid and a gas',
			step: 2
		},
		{ text: 'Explain shape, volume and squashing from the particle arrangement', step: 3 },
		{ text: 'Work out how much of the air is empty space', step: 5 },
		{ text: 'Show that a gas has mass', step: 6 }
	],
	steps: [
		{
			short: 'Tip them out',
			chapter: 'problem',
			title: 'What happens in a bigger container?',
			body: [
				'Move a steel block, some water and some air into wide, empty containers. Picture what each one does.',
				'The block, the water and the air are all made of tiny moving particles. Yet you already know they won’t behave the same. <b>What is different about their particles?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Solid, liquid and gas are the three states of matter. Matter means any stuff that has mass and takes up space.'
			},
			changes: ['+ three jars: steel, water, air', '+ three empty containers with a “?”'],
			metrics: { shape: '?', volume: '?', squash: '?', air: '?' },
			scene: { entities: tipThemOut() }
		},
		{
			short: 'Three states',
			chapter: 'explore',
			title: 'Same idea, three arrangements',
			body: [
				'Switch between solid, liquid and gas. In a <b>solid</b>, particles are packed in fixed places. In a <b>liquid</b>, they still touch but slide past each other. In a <b>gas</b>, they are far apart and fly about in every direction.',
				'The particles themselves are the same size in every state. Only their <b>arrangement and movement</b> change.'
			],
			callout: {
				kind: 'warn',
				text: 'Particles in a solid are never still. They vibrate on the spot all the time. A solid keeps its shape because each particle stays in its own place.'
			},
			changes: ['− jars', '+ one container and one particle box', '+ switch: solid, liquid, gas'],
			metrics: threeStates('solid').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'State',
				value: 'solid',
				options: [
					{ value: 'solid', label: 'Solid' },
					{ value: 'liquid', label: 'Liquid' },
					{ value: 'gas', label: 'Gas' }
				]
			},
			scene: threeStates('solid').scene,
			live: (v) => {
				const k = String(v.state);
				return threeStates(k === 'liquid' || k === 'gas' ? k : 'solid');
			}
		},
		{
			short: 'Why they behave so',
			chapter: 'derive',
			title: 'The arrangement explains everything',
			body: [
				'Each property follows from the picture. Particles that can’t move past each other keep a <b>fixed shape</b>. Particles that already touch can’t be pushed closer, so they keep a <b>fixed volume</b>.',
				'Liquid particles touch but can slide, so a liquid flows into the shape of its container but keeps its volume. Gas particles have empty space between them and fly off in all directions, so a gas spreads out and can be squashed.'
			],
			callout: {
				kind: 'insight',
				text: 'Particles attract each other when they are close. In a solid the pull holds them in place; in a gas they move too fast and are too far apart for it to hold them.'
			},
			changes: [
				'− container, box and panel',
				'+ table: particles → properties',
				'+ note on attraction'
			],
			metrics: { ...AFTER3, air: '?' },
			scene: { entities: whyTable() }
		},
		{
			short: 'Is sand a liquid?',
			chapter: 'predict',
			title: 'Sand pours. Is it a liquid?',
			body: [
				'Sand pours from a bag, and in a jar it takes the shape of the jar, a bit like water. So is sand a liquid?'
			],
			revealBody: [
				'Sand is a <b>solid</b>. Each grain is a tiny solid with its own shape: its particles are held in fixed places. Only the grains slide past each other.',
				'Pour water on a table and it spreads flat. Pour sand and it stands up in a heap. A liquid can’t do that.'
			],
			changes: [
				'− table',
				'+ a jar of sand',
				'+ a heap of sand',
				'~ (after you answer) a close-up of one grain'
			],
			metrics: { ...AFTER3, air: '?' },
			predict: {
				question: 'Sand pours and takes the shape of its jar. Sand is…',
				choices: [
					{
						text: 'a liquid, because it pours',
						hint: 'Look at the heap: water would spread flat. Think about one single grain.'
					},
					{ text: 'a solid: each grain keeps its own shape', correct: true },
					{
						text: 'a gas, because it spreads out',
						hint: 'Sand doesn’t fill the whole jar or float up into the air. It sits at the bottom.'
					},
					{
						text: 'a fourth state of matter',
						hint: 'Zoom in on one grain: it is hard and keeps its shape. That is a state you already know.'
					}
				]
			},
			scene: { entities: sand(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: sand(true) } } : {})
		},
		{
			short: 'Room in a gas',
			chapter: 'derive',
			title: 'Air is about 1/700 particles, the rest empty space',
			body: [
				'Air is mostly nitrogen. Cool nitrogen enough and it becomes a liquid, with its particles touching. Let that liquid boil at room temperature and the gas takes up <b>about 700 times</b> the space.',
				'The particles are the same; only the gaps grew. So in a gas, the particles themselves fill about 1 square in 700. The rest is empty space, which is why a gas squashes so easily.'
			],
			callout: {
				kind: 'warn',
				text: 'Between gas particles there is nothing at all, not even air. Air is the particles.'
			},
			changes: ['− sand', '+ a grid of 700 squares, one shaded', '+ panel: liquid to gas'],
			metrics: { ...AFTER3, squash: 'gas: about 700 ×', air: '?' },
			scene: { entities: roomInGas() }
		},
		{
			short: 'Air has mass',
			chapter: 'explore',
			title: 'Pump up a football and weigh it',
			body: [
				'Weigh a soft football, then pump air into it. Drag the slider. Each stroke pushes in about 0.4 litres of air, and the scale goes up by about <b>0.5 g</b>.',
				'Ten strokes add about 5 g. The ball hardly changes size, so the only new thing inside is air. <b>Gases have mass</b>, just like solids and liquids.'
			],
			callout: {
				kind: 'insight',
				text: '1 litre of air has a mass of about 1.2 g. The air in a classroom 8 m × 6 m × 3 m has a mass of about 170 kg, more than two adults.'
			},
			changes: ['− grid and panel', '+ a football on a scale', '+ a pump and a strokes slider'],
			metrics: football(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Pump strokes', min: 0, max: 10, step: 1, value: 0 }]
			},
			scene: football(0).scene,
			live: (v) => football(Number(v.n) || 0)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Solid:</b> particles packed in fixed places, vibrating. Keeps its shape and volume.</li><li><b>Liquid:</b> particles touching but free to slide. Flows, keeps its volume.</li><li><b>Gas:</b> particles far apart, flying about. Fills any container and squashes easily: about 700 times more room than in the liquid.</li><li>Every state has mass, even a gas.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens to the particles when ice melts, water boils and steam condenses?'
			},
			changes: ['− football and scale', '+ the three states side by side'],
			metrics: { ...AFTER3, air: '5.0 g' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'When water freezes into ice, its particles…',
			choices: [
				{ text: 'get smaller and harder' },
				{ text: 'stay the same, but get held in fixed places', correct: true },
				{ text: 'stop moving completely' },
				{ text: 'turn into a new kind of particle' }
			],
			explain:
				'The particles are the same size in every state. In a solid they are held in fixed places, where they still vibrate.'
		},
		{
			kind: 'number',
			question:
				'Each stroke of a pump pushes about 0.5 g of air into a football. How much heavier is the ball after 8 strokes?',
			answer: 4,
			unit: 'g',
			explain: '$8 \\times 0.5 = 4$ g. Air is a gas, and gases have mass too.'
		}
	]
};

export default lesson;
