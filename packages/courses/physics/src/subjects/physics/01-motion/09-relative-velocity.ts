import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	at,
	counter,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/09-relative-velocity.md
 * No physics kit yet: trains are polygons with a sloped nose and window
 * rectangles, velocities are arrow segments (5 scene units per m/s), the boat
 * is a small polygon, and the umbrella is an arc and a handle that tilt with
 * `turn` about the runner's hand. Ids stay the same across steps.
 *
 * Numbers (right is +): you +15 m/s; other train 25 m/s, 200 m long.
 * Same way 25 − 15 = +10 m/s, 20 s to pass; other way −25 − 15 = −40 m/s,
 * 5 s. River 60 m, rowing 2 m/s: 30 s across, drift = 30 × current.
 * Rain 4 m/s down, running 3 m/s: seen 4 down + 3 back = 5 m/s, tilt 36.9°.
 */

type Entities = Record<string, Entity>;

const YOU = 15; // m/s
const LEN = 200; // m, the other train
const VK = 5; // scene units per m/s

/** "+10 m/s", "−40 m/s", "0 m/s" */
const signed = (v: number) => (v > 0 ? `+${v} m/s` : v < 0 ? `−${-v} m/s` : '0 m/s');
/** 13.333 → "13.3", 20 → "20" */
const nice = (v: number) => String(Math.round(v * 10) / 10);

// ── Trains ──────────────────────────────────────────────────────────────────
const TOP_RAIL = 190;
const BOT_RAIL = 320;
const YOUR_X = 100;
const OTHER_X = 380;
const TRAIN_W = 280;
const YOUR_CX = YOUR_X + 130;
const OTHER_CX = OTHER_X + TRAIN_W / 2;

/** A train on rail `rail`, nose on the side it faces, with five windows. */
function train(id: string, x: number, w: number, rail: number, tone: Tone, faceLeft = false) {
	const top = rail - 42;
	const bot = rail - 4;
	const pts = faceLeft
		? [x + 26, top, x + w, top, x + w, bot, x, bot]
		: [x, top, x + w - 26, top, x + w, bot, x, bot];
	const out: Entities = { [id]: polygon(pts, { tone, fill: 0.3, width: 2 }) };
	for (let i = 0; i < 5; i++) {
		const wx = x + (faceLeft ? 40 : 14) + i * ((w - 54) / 5);
		out[`${id}W${i}`] = rect(wx, top + 6, 22, 10, { tone, fill: 0.6, width: 1 });
	}
	return out;
}

const rails = (): Entities => ({
	railTop: segment(30, TOP_RAIL, 770, TOP_RAIL, { width: 3, tone: 'muted' }),
	railBot: segment(30, BOT_RAIL, 770, BOT_RAIL, { width: 3, tone: 'muted' }),
	plus: text(730, 40, '→ is +', { size: 16, tone: 'muted' })
});

const yourTrain = (arrow: boolean): Entities => ({
	...train('you', YOUR_X, 260, TOP_RAIL, 'blue'),
	youL: text(YOUR_CX, TOP_RAIL - 14, 'your train', { size: 15, tone: 'blue' }),
	...(arrow
		? {
				youV: segment(YOUR_CX, 120, YOUR_CX + VK * YOU, 120, {
					width: 3,
					arrow: 'end',
					tone: 'blue'
				}),
				youVL: text(YOUR_CX + VK * YOU + 10, 120, signed(YOU), {
					size: 16,
					anchor: 'start',
					tone: 'blue'
				})
			}
		: { youV0: text(YOUR_CX, 120, '0 m/s', { size: 16, tone: 'blue' }) })
});

/** An arrow along row `y` from `x0` for velocity `v`, labelled at its tip. */
function velArrow(id: string, x0: number, y: number, v: number, label: string, tone: Tone) {
	const x1 = x0 + VK * v;
	return {
		[id]: segment(x0, y, x1, y, { width: 3, arrow: 'end', tone }),
		[`${id}L`]: text(x1 + (v > 0 ? 10 : -10), y, label, {
			size: 16,
			anchor: v > 0 ? 'start' : 'end',
			tone
		})
	} as Entities;
}

/** The other train at velocity `v`, with its arrow and (optionally) the velocity you see. */
function otherTrain(v: number, showSeen: boolean): Entities {
	const seen = v - YOU;
	const out: Entities = {
		...train('it', OTHER_X, TRAIN_W, BOT_RAIL, 'given', v < 0),
		itL: text(OTHER_CX, BOT_RAIL - 14, 'other train · 200 m', { size: 15 })
	};
	Object.assign(
		out,
		v === 0
			? { itV0: text(OTHER_CX, 250, '0 m/s: standing still', { size: 16 }) }
			: velArrow('itV', OTHER_CX, 250, v, signed(v), 'ink')
	);
	if (showSeen) {
		out.seenCap = text(40, 360, 'as you see it:', { size: 15, anchor: 'start', tone: 'result' });
		Object.assign(
			out,
			seen === 0
				? { seen0: text(OTHER_CX, 360, '0 m/s: level with you', { size: 16, tone: 'result' }) }
				: velArrow('seen', OTHER_CX, 360, seen, signed(seen), 'result')
		);
	}
	return out;
}

function passText(v: number) {
	const seen = v - YOU;
	if (seen === 0) return 'level with you: it never passes';
	const t = `200 m in ${nice(LEN / Math.abs(seen))} s`;
	if (v < 0) return `coming the other way: ${t}`;
	return seen > 0 ? `it overtakes you: ${t}` : `you overtake it: ${t}`;
}

function slide(v: number) {
	const seen = v - YOU;
	return {
		scene: {
			entities: {
				...rails(),
				...yourTrain(true),
				...otherTrain(v, true),
				readout: text(400, 405, passText(v), { size: 18, tone: 'accent' })
			}
		},
		metrics: {
			rel: signed(seen),
			time: seen === 0 ? 'never' : `${nice(LEN / Math.abs(seen))} s`,
			dist: '200 m'
		}
	};
}

// ── Step 2: who is watching ─────────────────────────────────────────────────
const PERSON_X = 300;
const TREE_X = 640;

function watcher(from: 'platform' | 'train') {
	const onTrain = from === 'train';
	const still = (id: string, x: number): Entities => ({
		[id]: text(x, 240, '0 m/s', { size: 16 })
	});
	const back = (id: string, x: number) => velArrow(id, x, 240, -YOU, signed(-YOU), 'ink');
	return {
		scene: {
			entities: {
				...rails(),
				head: text(300, 40, onTrain ? 'Watching from your train' : 'Watching from the platform', {
					size: 20
				}),
				...yourTrain(!onTrain),
				person: counter(PERSON_X, BOT_RAIL - 26, { r: 22, style: 'person', tone: 'accent' }),
				personL: text(PERSON_X, 350, 'person on the platform', { size: 15, tone: 'accent' }),
				treeTop: polygon([TREE_X, 228, TREE_X + 34, 290, TREE_X - 34, 290], {
					tone: 'teal',
					fill: 0.5,
					width: 2
				}),
				treeTrunk: rect(TREE_X - 6, 290, 12, 26, { tone: 'given', fill: 0.6, width: 1.5 }),
				treeL: text(TREE_X, 350, 'tree', { size: 15, tone: 'teal' }),
				...(onTrain ? back('pV', PERSON_X - 30) : still('pV0', PERSON_X - 60)),
				...(onTrain ? back('tV', TREE_X - 50) : still('tV0', TREE_X - 80))
			}
		},
		metrics: { rel: onTrain ? signed(-YOU) : '0 m/s', time: '?', dist: '200 m' }
	};
}

// ── Step 3 and 6 ────────────────────────────────────────────────────────────
function overtake(revealed: boolean) {
	return {
		scene: {
			entities: {
				...rails(),
				...yourTrain(true),
				...otherTrain(25, revealed),
				...(revealed
					? { readout: text(400, 405, '200 m in 20 s', { size: 18, tone: 'accent' }) }
					: {})
			}
		},
		metrics: revealed
			? { rel: signed(25 - YOU), time: '20 s', dist: '200 m' }
			: { rel: '?', time: '?', dist: '200 m' }
	};
}

function headOn(revealed: boolean) {
	return {
		scene: {
			entities: {
				...rails(),
				...yourTrain(true),
				...otherTrain(-25, true),
				readout: text(400, 405, revealed ? '200 m ÷ 40 m/s = 5 s' : 'passes your window in ? s', {
					size: 18,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: { rel: signed(-25 - YOU), time: revealed ? '5 s' : '?', dist: '200 m' }
	};
}

// ── Step 4: one second later ────────────────────────────────────────────────
const NL = { x: 80, y: 230, width: 600, min: 0, max: 30 };
const NX = (v: number) => at(NL, v);
const nlLabels: Record<string, string> = {};
for (let v = 0; v <= 30; v += 5) nlLabels[String(v)] = `${v} m`;

// ── Step 7: the river ───────────────────────────────────────────────────────
const RIVER_TOP = 110;
const RIVER_BOT = 350;
const MK = 4; // scene units per metre (60 m river = 240)
const BOAT_X = 150;
const ROW = 2; // m/s across
const WIDTH = 60; // m
const CROSS = WIDTH / ROW; // 30 s

function boat(id: string, x: number, cy: number, ghost = false) {
	return {
		[id]: polygon([x, cy - 18, x + 10, cy - 6, x + 10, cy + 16, x - 10, cy + 16, x - 10, cy - 6], {
			tone: 'given',
			fill: 0.6,
			width: 2,
			...(ghost ? { alpha: 0.35 } : {})
		})
	} as Entities;
}

function river(c: number) {
	const drift = c * CROSS;
	const endX = BOAT_X + MK * drift;
	const startY = RIVER_BOT - 18;
	const endY = RIVER_TOP + 18;
	const DX = 560; // velocity picture
	const DY = 300;
	const AK = 40; // scene units per m/s in the picture
	const out: Entities = {
		water: rect(30, RIVER_TOP, 740, RIVER_BOT - RIVER_TOP, { tone: 'blue', fill: 0.2, width: 2 }),
		farL: text(90, 90, 'far bank', { size: 15, tone: 'muted' }),
		nearL: text(90, 372, 'near bank', { size: 15, tone: 'muted' }),
		widthL: text(60, 230, '60 m', { size: 15, tone: 'muted' }),
		path: segment(BOAT_X, startY, endX, endY, { width: 2, dashed: true, tone: 'muted' }),
		...boat('boatG', BOAT_X, startY, true),
		sb1: counter(BOAT_X + (endX - BOAT_X) / 3, startY + (endY - startY) / 3, {
			r: 5,
			tone: 'accent'
		}),
		sb2: counter(BOAT_X + (2 * (endX - BOAT_X)) / 3, startY + (2 * (endY - startY)) / 3, {
			r: 5,
			tone: 'accent'
		}),
		...boat('boat', endX, endY),
		rowV: segment(DX, DY, DX, DY - AK * ROW, { width: 3, arrow: 'end', tone: 'blue' }),
		rowL: text(DX - 12, DY - (AK * ROW) / 2, 'rowing 2 m/s', {
			size: 15,
			anchor: 'end',
			tone: 'blue'
		}),
		readout: text(400, 405, `across in ${CROSS} s, lands ${nice(drift)} m downstream`, {
			size: 18,
			tone: 'accent'
		})
	};
	if (c > 0) {
		out.curV = segment(DX, DY - AK * ROW, DX + AK * c, DY - AK * ROW, {
			width: 3,
			arrow: 'end',
			tone: 'teal'
		});
		out.curL = text(DX + (AK * c) / 2, DY - AK * ROW - 22, `current ${c} m/s`, {
			size: 15,
			tone: 'teal'
		});
		out.resV = segment(DX, DY, DX + AK * c, DY - AK * ROW, {
			width: 3,
			dashed: true,
			arrow: 'end',
			tone: 'result'
		});
	}
	return {
		scene: { entities: out },
		metrics: {
			rel: c === 0 ? '2 m/s across' : `2 m/s across + ${c} m/s downstream`,
			time: `${CROSS} s`,
			dist: `${nice(drift)} m`
		}
	};
}

// ── Step 8: running in the rain ─────────────────────────────────────────────
const RUN_X = 250;
const HAND_Y = 350;
const TILT = (Math.atan(3 / 4) * 180) / Math.PI; // 36.9°

function rain(revealed: boolean): Entities {
	const out: Entities = {
		ground3: segment(40, 380, 480, 380, { width: 3, tone: 'muted' }),
		runner: counter(RUN_X, 352, { r: 26, style: 'person', tone: 'accent' }),
		umb: arc(RUN_X, 318, 42, 0, 180, {
			tone: 'blue',
			turn: revealed ? -TILT : 0,
			origin: [RUN_X, HAND_Y]
		}),
		umbH: segment(RUN_X, 276, RUN_X, HAND_Y, {
			width: 2.5,
			turn: revealed ? -TILT : 0,
			origin: [RUN_X, HAND_Y]
		}),
		runV: segment(RUN_X - 40, 408, RUN_X + 35, 408, { width: 3, arrow: 'end', tone: 'accent' }),
		runVL: text(RUN_X + 45, 408, 'you: 3 m/s', { size: 15, anchor: 'start', tone: 'accent' }),
		rHead: text(660, 70, revealed ? 'rain as you see it' : 'rain, seen from the ground', {
			size: 16
		}),
		rDown: segment(700, 110, 700, 210, { width: 3, arrow: 'end', tone: 'blue' }),
		rDownL: text(712, 160, '4 m/s', { size: 15, anchor: 'start', tone: 'blue' })
	};
	// Two staggered rows of drops; after the reveal they slant 3 across for 4 down.
	const dx = revealed ? -18 : 0;
	const drops = [70, 150, 230, 310, 390, 450].flatMap((x) => [
		[x, 80],
		[x - 30, 180]
	]);
	drops.forEach(([x, y], i) => {
		out[`r${i}`] = segment(x! - dx / 2, y!, x! + dx / 2, y! + 24, { width: 2, tone: 'blue' });
	});
	if (revealed) {
		out.rBack = segment(700, 210, 625, 210, { width: 3, arrow: 'end', tone: 'accent' });
		out.rBackL = text(662, 232, '3 m/s back', { size: 15, tone: 'accent' });
		out.rSeen = segment(700, 110, 625, 210, { width: 3, arrow: 'end', tone: 'result' });
		out.rSeenL = text(650, 150, '5 m/s', { size: 15, anchor: 'end', tone: 'result' });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'relative-velocity',
	title: 'Relative velocity: trains, boats and rain',
	summary:
		'A train on the next track can crawl past you or flash by at the same speed. Find out why, and why rain seems to slant when you run.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['velocity'],
	metrics: [
		{ key: 'rel', label: 'Velocity you see' },
		{ key: 'time', label: 'Time' },
		{ key: 'dist', label: 'Distance' }
	],
	goals: [
		{ text: 'Say that a velocity depends on who is watching', step: 2 },
		{
			text: 'Find the velocity one moving thing sees of another: $v_\\text{seen} = v_\\text{it} - v_\\text{you}$',
			step: 4
		},
		{ text: 'Use relative velocity to find how long one train takes to pass another', step: 6 },
		{ text: 'Find where a boat lands when the river carries it', step: 7 },
		{ text: 'Explain why rain seems to slant when you run', step: 8 }
	],
	steps: [
		{
			short: 'Two trains',
			chapter: 'problem',
			title: 'How fast does the other train go past?',
			body: [
				'You are on a train going at 15 m/s (54 km/h). A 200 m long train on the next track goes at 25 m/s (90 km/h).',
				'When it overtakes you, it creeps past for ages. When it comes the other way, it is gone in a flash. How fast does it <b>seem</b> to move, and how long does it take to pass your window?'
			],
			callout: {
				kind: 'concept',
				text: 'We treat each train as moving along a straight line, with right as + and left as −, as in the lesson on velocity.'
			},
			changes: ['+ two tracks and two trains', '+ their velocities', '+ the question'],
			metrics: { rel: '?', time: '?', dist: '200 m' },
			scene: {
				entities: {
					...rails(),
					...yourTrain(true),
					...train('it', OTHER_X, TRAIN_W, BOT_RAIL, 'given'),
					itL: text(OTHER_CX, BOT_RAIL - 14, 'other train · 200 m', { size: 15 }),
					itV: segment(OTHER_CX - 60, 250, OTHER_CX + 60, 250, {
						width: 3,
						arrow: 'both',
						tone: 'ink'
					}),
					itVL: text(OTHER_CX + 75, 250, '25 m/s, either way', { size: 16, anchor: 'start' }),
					q: text(400, 405, 'How fast does it seem to pass you? ? m/s', {
						size: 18,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Who is watching?',
			chapter: 'explore',
			title: 'Velocity depends on who is watching',
			body: [
				'Switch between the two watchers. To the person on the platform, your train moves at +15 m/s and the tree stands still. To you on the train, the train is still and the tree <b>rushes backwards</b> at 15 m/s.',
				'Both are right. A velocity is always measured by someone, and it is called the <b>relative velocity</b>: the velocity as that watcher sees it.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why, at a station, you sometimes can’t tell whether your train or the one beside it has started to move.'
			},
			changes: [
				'− other train',
				'+ a person on the platform and a tree',
				'+ watcher to switch between'
			],
			metrics: watcher('train').metrics,
			interact: {
				kind: 'toggle',
				key: 'from',
				label: 'Watch from',
				value: 'train',
				options: [
					{ value: 'platform', label: 'The platform' },
					{ value: 'train', label: 'Your train' }
				]
			},
			scene: watcher('train').scene,
			live: (v) => watcher(String(v.from) === 'platform' ? 'platform' : 'train')
		},
		{
			short: 'Overtaking',
			chapter: 'predict',
			title: 'The other train overtakes you',
			body: [
				'The other train goes the same way as you, at +25 m/s. You go at +15 m/s. How fast does it seem to move past your window?'
			],
			revealBody: [
				'<b>+10 m/s.</b> Each second it goes 25 m and you go 15 m, so it gets 10 m further ahead. Its 200 m length takes $200 \\div 10 = 20$ s to pass you.'
			],
			changes: [
				'− person and tree',
				'+ the other train, going your way at +25 m/s',
				'~ (after you answer) + the velocity you see'
			],
			metrics: overtake(false).metrics,
			predict: {
				question: 'To you, the other train seems to move at…',
				choices: [
					{
						text: '+40 m/s',
						hint: 'Adding is for trains going opposite ways. This one is going your way, so you are partly keeping up with it.'
					},
					{
						text: '+25 m/s',
						hint: '+25 m/s is its velocity seen from the ground. You are moving too, the same way.'
					},
					{ text: '+10 m/s', correct: true },
					{
						text: '0 m/s',
						hint: 'It would look still only if it went at your velocity, +15 m/s. It is faster.'
					}
				]
			},
			scene: overtake(false).scene,
			live: ({ revealed }) => overtake(revealed === true)
		},
		{
			short: 'One second later',
			chapter: 'derive',
			title: 'Subtract your velocity',
			body: [
				'Start both trains side by side. After 1 s you have moved 15 m and the other train 25 m, so it is 10 m ahead. To you, it moves at +10 m/s.',
				'Whatever you watch, take away your own velocity: $v_\\text{seen} = v_\\text{it} - v_\\text{you}$. The tree checks out too: $0 - 15 = -15$ m/s, <b>backwards</b>, as you saw from the train.'
			],
			callout: {
				kind: 'tip',
				text: 'The units match, so you can subtract: m/s − m/s = m/s. Keep the signs: a velocity to the left goes in as a negative number.'
			},
			changes: [
				'− trains',
				'+ positions after 1 s on a number line',
				'+ working: v_seen = v_it − v_you'
			],
			metrics: { rel: '+10 m/s', time: '20 s', dist: '200 m' },
			scene: {
				entities: {
					line: numberLine({ ...NL, step: 5, labels: nlLabels }),
					youG: counter(NX(0), 100, { r: 9, tone: 'blue', alpha: 0.35 }),
					youMv: segment(NX(0) + 14, 100, NX(15) - 14, 100, {
						width: 3,
						arrow: 'end',
						tone: 'blue'
					}),
					youP: counter(NX(15), 100, { r: 9, tone: 'blue' }),
					youPL: text((NX(0) + NX(15)) / 2, 76, 'you: 15 m in 1 s', { size: 16, tone: 'blue' }),
					itG: counter(NX(0), 170, { r: 9, tone: 'given', alpha: 0.35 }),
					itMv: segment(NX(0) + 14, 170, NX(25) - 14, 170, { width: 3, arrow: 'end' }),
					itP: counter(NX(25), 170, { r: 9, tone: 'given' }),
					itPL: text((NX(0) + NX(25)) / 2, 146, 'other train: 25 m in 1 s', { size: 16 }),
					gap: segment(NX(15) + 14, 100, NX(25), 100, {
						width: 2.5,
						dashed: true,
						tone: 'result'
					}),
					gapL: text((NX(15) + NX(25)) / 2, 76, '10 m gap', { size: 16, tone: 'result' }),
					work: panel(
						150,
						275,
						500,
						[
							'$v_\\text{seen} = v_\\text{it} - v_\\text{you}$',
							'Other train: $25 - 15 = +10$ m/s',
							'Tree: $0 - 15 = -15$ m/s'
						],
						{ title: 'Velocity you see', size: 17, lineH: 34, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Change its velocity',
			chapter: 'explore',
			title: 'Same way, other way',
			body: [
				'Drag the slider to change the other train’s velocity. Right is +, left is −. Watch the velocity you see: $v_\\text{it} - 15$.',
				'Coming the other way at −25 m/s, it seems to move at $-25 - 15 = -40$ m/s: <b>the speeds add</b>. That is why it is past your window in only 5 s.'
			],
			callout: {
				kind: 'warn',
				text: 'Subtract velocities, not speeds. For trains going opposite ways the signs differ, so taking away a velocity adds the speeds: 25 m/s and 15 m/s give 40 m/s, not 10 m/s.'
			},
			changes: [
				'− number line and working',
				'+ the trains again',
				'+ slider for the other train’s velocity'
			],
			metrics: slide(25).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'v',
						label: 'Other train’s velocity (m/s)',
						min: -30,
						max: 30,
						step: 5,
						value: 25
					}
				]
			},
			scene: slide(25).scene,
			live: (v) => slide(Number(v.v))
		},
		{
			short: 'Head-on',
			chapter: 'predict',
			title: 'How long does it take to pass?',
			body: [
				'The 200 m train comes the other way at −25 m/s, and you go at +15 m/s. From the moment its front reaches your window until its back goes past, how many seconds pass?'
			],
			revealBody: [
				'To you it moves at 40 m/s, so its 200 m goes past in $200 \\div 40 = 5$ s. Overtaking you, it took 20 s: <b>4 times as long</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Time = distance ÷ speed works for relative motion too. Use the speed you see, and the length that has to go past you.'
			},
			changes: [
				'− slider',
				'~ other train going left at −25 m/s',
				'~ (after you answer) the time filled in'
			],
			metrics: headOn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'It takes … s to pass your window.',
				answer: 5,
				tolerance: 0,
				hints: [
					{
						values: [20],
						text: '20 s is for the train going your way, at 10 m/s as you see it. This one comes towards you.'
					},
					{
						values: [8],
						text: '8 s uses its speed from the ground, 25 m/s. You are moving towards it too.'
					},
					{
						values: [13, 13.3],
						text: 'That uses your speed, 15 m/s. Use the speed you see: 40 m/s.'
					}
				],
				otherHint: 'Divide its length, 200 m, by the speed you see, 40 m/s.'
			},
			scene: headOn(false).scene,
			live: ({ revealed }) => headOn(revealed === true)
		},
		{
			short: 'Crossing a river',
			chapter: 'explore',
			title: 'Where does the boat land?',
			body: [
				'You row a boat at 2 m/s through the water, pointing straight across a 60 m river. The water itself flows to the right. Seen from the bank, the boat <b>moves across and downstream</b> at the same time.',
				'Drag the slider to change the current. Crossing always takes $60 \\div 2 = 30$ s. A faster current carries you further in those 30 s.'
			],
			callout: {
				kind: 'insight',
				text: 'The current doesn’t slow the crossing. Your 2 m/s across is measured relative to the water, and the water’s flow only changes where you land.'
			},
			changes: ['− trains', '+ a river and a boat', '+ slider for the current'],
			metrics: river(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Current (m/s)', min: 0, max: 2, step: 0.5, value: 1 }]
			},
			scene: river(1).scene,
			live: (v) => river(Number(v.c))
		},
		{
			short: 'Running in the rain',
			chapter: 'predict',
			title: 'Which way should you tilt the umbrella?',
			body: [
				'Rain falls straight down at 4 m/s on a still day. You run through it at 3 m/s. To stay dry, which way should you tilt your umbrella?'
			],
			revealBody: [
				'<b>Forwards.</b> Take away your velocity: to you, the rain falls 4 m/s down and also comes 3 m/s back towards you. So it seems to slant at you from the front.'
			],
			callout: {
				kind: 'tip',
				text: 'If you have met Pythagoras’ theorem: to you, the rain moves at $\\sqrt{3^2 + 4^2} = 5$ m/s, faster than it really falls.'
			},
			changes: [
				'− river and boat',
				'+ a runner with an umbrella, in the rain',
				'~ (after you answer) the rain slants and the umbrella tilts'
			],
			metrics: { rel: '?', time: '—', dist: '—' },
			predict: {
				question: 'You should tilt your umbrella…',
				choices: [
					{
						text: 'straight up: the rain falls straight down',
						hint: 'That is right for someone standing still. You are running into the rain.'
					},
					{
						text: 'backwards, behind you',
						hint: 'Running forward, you meet the rain from the front, the way a car’s windscreen gets wet first.'
					},
					{ text: 'forwards', correct: true }
				]
			},
			scene: { entities: rain(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: rain(true) },
							metrics: { rel: '4 m/s down, 3 m/s back', time: '—', dist: '—' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A velocity depends on <b>who is watching</b>: it is always relative to someone.</li><li>The velocity you see: $v_\\text{seen} = v_\\text{it} - v_\\text{you}$. Keep the signs.</li><li>Same direction: the speeds subtract. Opposite directions: the speeds add.</li><li>Time to pass = length ÷ the speed you see.</li><li>A river current doesn’t change the crossing time, only where you land.</li><li>Running in rain, the rain seems to come from the front, so tilt your umbrella forwards.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: forces. What makes a train speed up, slow down or stop?'
			},
			changes: ['− runner and rain', '+ recap card'],
			metrics: { rel: '+10 m/s', time: '20 s', dist: '200 m' },
			scene: {
				entities: {
					rules: panel(
						150,
						80,
						500,
						[
							'Velocity depends on the watcher',
							'$v_\\text{seen} = v_\\text{it} - v_\\text{you}$',
							'Same way: speeds subtract',
							'Opposite ways: speeds add',
							'Time to pass = length ÷ speed you see'
						],
						{ title: 'Rules', size: 18, lineH: 40 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two cars drive straight towards each other at 20 m/s and 25 m/s. To one driver, the other car seems to approach at…',
			choices: [
				{ text: '5 m/s' },
				{ text: '25 m/s' },
				{ text: '45 m/s', correct: true },
				{ text: '20 m/s' }
			],
			explain: 'In opposite directions the speeds add: 20 + 25 = 45 m/s.'
		},
		{
			kind: 'number',
			question:
				'Your train moves at 20 m/s. A 200 m train passes the other way at 30 m/s. How long does it take to pass your window, in seconds?',
			answer: 4,
			unit: 's',
			explain: 'Opposite directions: you see it at 20 + 30 = 50 m/s, so 200 m ÷ 50 m/s = 4 s.'
		}
	]
};

export default lesson;
