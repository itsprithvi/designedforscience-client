import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: do heavy things fall faster?
 * No physics kit: balls are counters, the feather is a leaf-shaped polygon
 * with a quill segment, the hammer a rect head on a segment handle, a sheet
 * of paper a thin rect. Weight arrows are thick arrowed segments, tail on
 * the object. Strobe pictures show where things are at 0, 0.3 and 0.6 s.
 *
 * Numbers (checked with python3): fall distance d = ½ × 9.8 × t²:
 * 0.3 s → 0.441 m, 0.6 s → 1.764 m; 2 m takes √(4 ÷ 9.8) = 0.639 s.
 * 150 scene units per metre from y 70: 0.3 s → y 136, 0.6 s → y 335.
 * Weight = m × 9.8: 1 kg 9.8 N, 10 kg 98 N, 20 kg 196 N; a = W ÷ m = 9.8.
 * Moon: g = 1.62 m/s²; from 1.5 m, t = √(2 × 1.5 ÷ 1.62) = 1.36 s ≈ 1.4 s.
 * A sheet of A4 paper (80 g/m², 0.0625 m²) has a mass of about 5 g.
 * Apollo 15: David Scott, 2 August 1971, hammer and falcon feather.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const TOP = 70;
const PX_M = 150;
const TIMES = [0, 0.3, 0.6];
const yAt = (t: number) => TOP + 0.5 * G * t * t * PX_M;
const FLOOR = TOP + 2 * PX_M; // 2 m below the start: y 370

const weightArrow = (x: number, y: number, len: number, tone: Tone = 'error') =>
	segment(x, y, x, y + len, { width: 4, arrow: 'end', tone });

/** A feather centred at (x, y), about 24 wide and 56 tall. */
function feather(id: string, x: number, y: number, opacity = 1): Entities {
	return {
		[id]: polygon(
			[
				x,
				y - 28,
				x + 10,
				y - 16,
				x + 12,
				y + 4,
				x + 6,
				y + 22,
				x,
				y + 17,
				x - 6,
				y + 22,
				x - 12,
				y + 4,
				x - 10,
				y - 16
			],
			{ tone: 'muted', fill: 0.45, width: 1.5, alpha: opacity }
		),
		[`${id}Q`]: segment(x, y - 24, x, y + 28, { width: 2, alpha: opacity })
	};
}

/** Ball (cricket-ball red) at (x, y). */
const ball = (x: number, y: number, opacity = 1, r = 14) =>
	counter(x, y, { r, tone: 'error', opacity });

/** Common-idea tag. */
const tag = (x: number, y: number, w: number, claim: string): Entities => ({
	tagBox: rect(x, y, w, 84, { tone: 'error', fill: 0.1, width: 1.5 }),
	tagHead: text(x + w / 2, y + 22, 'COMMON IDEA', { size: 14, tone: 'error' }),
	tagText: text(x + w / 2, y + 56, claim, { size: 16 })
});

const floor = (x0 = 40, x1 = 440): Entities => ({
	floor: segment(x0, FLOOR, x1, FLOOR, { width: 4, tone: 'teal' })
});

/** Time labels on the left for the strobe rows. */
const timeLabels = (): Entities =>
	Object.fromEntries(
		TIMES.map((t, i) => [
			`tl${i}`,
			text(40, yAt(t), `${t} s`, { size: 15, anchor: 'start', tone: 'muted' })
		])
	);

// ── Step 1: in air, the everyday picture ────────────────────────────────────
function everyday(): Entities {
	return {
		...floor(),
		drop: segment(100, TOP, 400, TOP, { width: 2, dashed: true, tone: 'muted' }),
		dropL: text(250, TOP - 30, 'both let go here, at the same moment', { size: 15, tone: 'muted' }),
		bStart: ball(180, TOP, 0.3),
		b: ball(180, 345),
		bL: text(180, 400, 'cricket ball', { size: 16 }),
		...feather('fStart', 320, TOP + 28, 0.3),
		...feather('f', 320, 175),
		fL: text(320, 400, 'feather', { size: 16 }),
		...tag(450, 90, 320, '“Heavier things fall faster.”')
	};
}

// ── Step 2 and 8: no air ────────────────────────────────────────────────────
function vacuum(): Entities {
	const e: Entities = {
		tube: rect(130, 30, 300, 360, { tone: 'blue', fill: 0.05, dashed: true, width: 2 }),
		tubeL: text(280, 410, 'no air inside', { size: 16, tone: 'blue' }),
		...timeLabels()
	};
	TIMES.forEach((t, i) => {
		const last = i === TIMES.length - 1;
		e[last ? 'b' : `bg${i}`] = ball(220, yAt(t), last ? 1 : 0.3);
		Object.assign(e, feather(last ? 'f' : `fg${i}`, 340, yAt(t), last ? 1 : 0.3));
	});
	e.calc = panel(460, 70, 310, ['$d = \\tfrac12 g t^2$', '0.3 s → 0.44 m', '0.6 s → 1.76 m'], {
		title: 'BALL AND FEATHER, BOTH',
		size: 18
	});
	e.same = text(615, 260, 'side by side, all the way', { size: 18, tone: 'result' });
	return e;
}

// ── Step 3: why — weight and mass grow together ─────────────────────────────
function why(): Entities {
	return {
		b1: ball(130, 130, 1, 18),
		b1L: text(130, 90, '1 kg', { size: 17 }),
		w1: weightArrow(130, 148, 15),
		w1L: text(150, 175, '9.8 N', { size: 16, anchor: 'start', tone: 'error' }),
		b10: ball(290, 130, 1, 34),
		b10L: text(290, 74, '10 kg', { size: 17 }),
		w10: weightArrow(290, 164, 147),
		w10L: text(310, 260, '98 N', { size: 16, anchor: 'start', tone: 'error' }),
		calc: panel(
			420,
			70,
			350,
			[
				'$a = F \\div m$ (force ÷ mass)',
				'1 kg: $9.8 \\div 1 = 9.8$ m/s²',
				'10 kg: $98 \\div 10 = 9.8$ m/s²'
			],
			{ title: 'HOW FAST THEY SPEED UP', size: 18, highlight: 2 }
		),
		note: text(400, 385, '10 times the pull, but 10 times as hard to speed up', {
			size: 19,
			tone: 'result'
		})
	};
}

// ── Step 4: mass slider ─────────────────────────────────────────────────────
function massDrop(mRaw: number) {
	const m = Math.min(20, Math.max(1, Math.round(mRaw)));
	const r = 12 + (18 * (m - 1)) / 19;
	const W = m * G;
	const e: Entities = { ...floor(30, 430), ...timeLabels() };
	TIMES.forEach((t, i) => {
		const last = i === TIMES.length - 1;
		e[last ? 'b1' : `ag${i}`] = ball(170, yAt(t), last ? 1 : 0.3, 12);
		e[last ? 'bm' : `mg${i}`] = ball(340, yAt(t), last ? 1 : 0.3, r);
	});
	e.l1 = text(170, 405, '1 kg', { size: 16 });
	e.lm = text(340, 405, `${m} kg`, { size: 16 });
	e.fbd = rect(460, 40, 310, 340, { tone: 'muted', fill: 0.04, dashed: true, width: 1.5 });
	e.fbdT = text(615, 66, `forces on the ${m} kg ball`, { size: 16, tone: 'muted' });
	e.fb = ball(615, 120, 1, r);
	e.fw = weightArrow(615, 120 + r, W * 0.8);
	e.fwL = text(625, 130 + r + W * 0.4, `${Math.round(W * 10) / 10} N`, {
		size: 16,
		anchor: 'start',
		tone: 'error'
	});
	e.fa = text(615, 350, `$a = ${Math.round(W * 10) / 10} \\div ${m} = 9.8$ m/s²`, {
		size: 17,
		tone: 'result'
	});
	return {
		scene: { entities: e },
		metrics: {
			m: `${m} kg`,
			W: `${Math.round(W * 10) / 10} N`,
			a: '9.8 m/s²',
			t: '0.64 s'
		}
	};
}

// ── Step 5: switch the air on ───────────────────────────────────────────────
function airDrop(air: boolean): Entities {
	const e: Entities = { ...floor(30, 430), ...timeLabels() };
	// With air the feather soon falls slowly and steadily, swaying: drawn roughly.
	const fy = (i: number) => (air ? TOP + 30 * i : yAt(TIMES[i] ?? 0));
	const fx = (i: number) => (air && i === 1 ? 350 : 320);
	const fyLast = fy(2);
	TIMES.forEach((t, i) => {
		const last = i === TIMES.length - 1;
		e[last ? 'b' : `bg${i}`] = ball(170, yAt(t), last ? 1 : 0.3);
		Object.assign(e, feather(last ? 'f' : `fg${i}`, fx(i), fy(i), last ? 1 : 0.3));
	});
	e.l1 = text(170, 405, 'cricket ball', { size: 16 });
	e.l2 = text(320, 405, 'feather', { size: 16 });
	if (air) {
		e.drag = segment(295, fyLast, 295, fyLast - 30, { width: 4, arrow: 'end', tone: 'blue' });
		e.dragL = text(287, fyLast - 15, 'air drag', { size: 16, anchor: 'end', tone: 'blue' });
		e.fw = weightArrow(320, fyLast + 26, 30);
		e.fwL = text(334, fyLast + 45, 'weight', { size: 15, anchor: 'start', tone: 'error' });
	}
	e.box = panel(
		470,
		90,
		300,
		air
			? ['air pushes up on both', 'feather: drag ≈ weight', 'ball: drag ≪ weight']
			: ['no drag on either', 'only gravity acts', 'same 9.8 m/s² for both'],
		{ title: air ? 'WITH AIR (DRAWN ROUGHLY)' : 'NO AIR', size: 17 }
	);
	return e;
}

// ── Step 6: Apollo 15 ───────────────────────────────────────────────────────
function moon(): Entities {
	const hammer = (x: number, y: number, opacity = 1): Entities => ({
		[`hh${y}`]: rect(x - 20, y - 32, 40, 14, {
			tone: 'muted',
			fill: 0.8,
			width: 1.5,
			alpha: opacity
		}),
		[`hs${y}`]: segment(x, y - 18, x, y + 30, { width: 5, tone: 'given', alpha: opacity })
	});
	return {
		ground: rect(30, 370, 740, 40, { tone: 'muted', fill: 0.35, width: 1.5 }),
		astro: counter(150, 320, { style: 'person', r: 50, tone: 'muted' }),
		...hammer(280, 170, 0.3),
		...feather('fs', 380, 170, 0.3),
		...hammer(280, 320),
		...feather('f', 380, 320),
		lvl: segment(240, 170, 420, 170, { width: 2, dashed: true, tone: 'muted' }),
		lvl2: segment(240, 320, 420, 320, { width: 2, dashed: true, tone: 'result' }),
		same: text(290, 60, 'let go together, land together', { size: 18, tone: 'result' }),
		calc: panel(
			470,
			60,
			300,
			[
				'Apollo 15, 2 August 1971',
				'Moon: no air, $g \\approx 1.62$ m/s²',
				'from 1.5 m: about 1.4 s'
			],
			{ title: 'ON THE MOON', size: 17 }
		)
	};
}

// ── Step 7: same mass, different shape ──────────────────────────────────────
function paper(): Entities {
	return {
		...floor(30, 770),
		sheet: rect(150, 150, 140, 8, { tone: 'given', fill: 0.6, width: 1.5 }),
		sheetL: text(220, 120, 'flat sheet, about 5 g', { size: 17 }),
		sheetN: text(220, 190, 'big area: lots of drag', { size: 16, tone: 'blue' }),
		crumple: counter(560, 340, { r: 22, tone: 'given' }),
		crumpleL: text(560, 280, 'same sheet, crumpled: 5 g', { size: 17 }),
		crumpleN: text(560, 400, 'small area: little drag', { size: 16, tone: 'blue' }),
		start: segment(100, 90, 700, 90, { width: 2, dashed: true, tone: 'muted' }),
		startL: text(400, 60, 'dropped together from here', { size: 15, tone: 'muted' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['free-fall', 'mass-and-weight', 'newtons-second-law'],
	lesson: {
		id: 'heavy-and-light-fall',
		title: 'Do heavy things fall faster? Not without air',
		summary:
			'Drop a ball and a feather and the ball wins. But take the air away and a hammer and a feather land together, as an astronaut showed on the Moon.',
		level: 'beginner',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say how things fall when there is no air', step: 2 },
			{ text: 'Explain why mass makes no difference', step: 3 },
			{ text: 'See what air changes, and why', step: 5 },
			{ text: 'Describe the hammer and feather on the Moon', step: 6 }
		],
		metrics: [
			{ key: 'm', label: 'Mass' },
			{ key: 'W', label: 'Weight' },
			{ key: 'a', label: 'Acceleration' },
			{ key: 't', label: 'Time to fall 2 m' }
		],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'A ball and a feather',
				body: [
					'Let go of a cricket ball and a feather at the same moment. The ball hits the floor while the feather is still drifting.',
					'So it is natural to think that <b>heavier things fall faster</b>. Aristotle taught this over 2,000 years ago, and many people still believe it.'
				],
				changes: ['+ a ball and a feather dropped together', '+ the common idea'],
				scene: { entities: everyday() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Without air, everything falls the same',
				body: [
					'<b>With no air in the way, all objects fall with the same acceleration</b>, whatever their mass: about 9.8 m/s² near Earth’s surface.',
					'Acceleration of 9.8 m/s² means the speed grows by 9.8 m/s every second. In a tube with the air pumped out, a ball and a feather stay side by side all the way down.'
				],
				callout: {
					kind: 'insight',
					text: 'The difference you see every day comes from the air, not from the mass.'
				},
				changes: ['+ a tube with no air', '~ ball and feather shown every 0.3 s'],
				scene: { entities: vacuum() }
			},
			{
				short: 'Why mass cancels',
				chapter: 'derive',
				title: 'A bigger pull, but harder to speed up',
				body: [
					'A 10 kg ball has 10 times the weight of a 1 kg ball: Earth pulls it 10 times harder. But it also has 10 times the mass, so it is 10 times harder to speed up.',
					'Acceleration is force divided by mass: $98 \\text{ N} \\div 10 \\text{ kg} = 9.8$ m/s², the same as $9.8 \\text{ N} \\div 1 \\text{ kg}$. <b>The extra pull is exactly matched by the extra mass.</b>'
				],
				changes: ['− the tube', '+ a 1 kg and a 10 kg ball with their weights', '+ the sum'],
				scene: { entities: why() }
			},
			{
				short: 'Change the mass',
				chapter: 'explore',
				title: 'Make one ball heavier',
				body: [
					'Drag the slider to change the right-hand ball’s mass from 1 kg to 20 kg. Its weight arrow grows, but its acceleration stays 9.8 m/s².',
					'With no air, both balls fall 2 m in the same 0.64 s, side by side.'
				],
				changes: ['+ a mass slider', '+ the forces on the chosen ball'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'm', label: 'Mass of the right ball (kg)', min: 1, max: 20, step: 1, value: 10 }
					]
				},
				metrics: massDrop(10).metrics,
				scene: massDrop(10).scene,
				live: (vars) => massDrop(Number(vars.m))
			},
			{
				short: 'Switch on the air',
				chapter: 'explore',
				title: 'What air changes',
				body: [
					'Switch the air on and off. Air pushes up on anything falling through it. This drag depends mostly on the object’s size, shape and speed, not on its mass.',
					'For the feather, the drag soon matches its tiny weight, so it drifts down slowly. For the ball, the drag is tiny next to its weight, so it hardly notices.'
				],
				changes: ['− the mass slider', '+ an air on/off switch', '~ feather slowed by drag'],
				interact: {
					kind: 'toggle',
					key: 'air',
					label: 'Air',
					value: 'on',
					options: [
						{ value: 'on', label: 'With air' },
						{ value: 'off', label: 'No air' }
					]
				},
				scene: { entities: airDrop(true) },
				live: (vars) => ({ scene: { entities: airDrop(String(vars.air) !== 'off') } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'A hammer and a feather on the Moon',
				body: [
					'On 2 August 1971, Apollo 15 astronaut David Scott held a hammer and a falcon feather on the Moon, where there is no air, and let go of both at once.',
					'They <b>hit the ground together</b>, live on television. The Moon pulls more weakly (about 1.62 m/s²), so they fell more slowly than on Earth: dropped from 1.5 m, they would take about 1.4 s.'
				],
				changes: ['− the air switch', '+ the Moon', '+ a hammer and a feather'],
				scene: { entities: moon() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Two mix-ups to drop',
				body: [
					'Mass alone does not decide how fast things fall. In air, what matters is how big the drag is compared with the weight. Crumple a sheet of paper and it falls much faster, though its mass is the same.',
					'And “the same acceleration” is not “the same force”: the heavier object is pulled harder. It just needs more force to speed up.'
				],
				callout: {
					kind: 'warn',
					text: 'Falling at 9.8 m/s² does not mean falling at 9.8 m/s. The speed keeps growing, by 9.8 m/s every second, until air drag (if there is air) catches up with the weight.'
				},
				changes: ['− the Moon', '+ a flat and a crumpled sheet of paper'],
				scene: { entities: paper() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Without air, everything falls with the same acceleration: about 9.8 m/s² on Earth.</li><li>A heavier object is pulled harder, but is just as much harder to speed up.</li><li>In air, drag slows light, spread-out things like feathers much more.</li><li>On the Moon, with no air, a hammer and a feather landed together.</li></ul>'
				],
				changes: ['+ the no-air tube again'],
				scene: { entities: vacuum() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'In a huge chamber with all the air pumped out, a 5 kg bowling ball and a feather are let go together. What happens?',
				choices: [
					{ text: 'The bowling ball lands first' },
					{ text: 'The feather floats' },
					{ text: 'They land together', correct: true },
					{ text: 'The feather lands first' }
				],
				explain: 'With no air there is no drag, so both fall with the same acceleration.'
			},
			{
				kind: 'choice',
				question:
					'A flat sheet of paper and an identical sheet crumpled into a ball are dropped together in a room. What happens?',
				choices: [
					{ text: 'The crumpled one lands first: it meets less air drag', correct: true },
					{ text: 'They land together: they have the same mass' },
					{ text: 'The flat one lands first: it is wider' }
				],
				explain:
					'The masses and weights are the same, but the crumpled sheet has a much smaller area, so air slows it far less.'
			},
			{
				kind: 'choice',
				question:
					'A 10 kg ball is pulled down 10 times harder than a 1 kg ball. Why does it not fall faster (with no air)?',
				choices: [
					{ text: 'Gravity does not depend on mass' },
					{ text: 'The pull is the same on both' },
					{ text: 'Heavy things are held up by the air' },
					{ text: 'It has 10 times the mass, so it is 10 times harder to speed up', correct: true }
				],
				explain:
					'Acceleration = force ÷ mass, and both go up 10 times, so the acceleration stays 9.8 m/s².'
			}
		]
	}
};

export default study;
