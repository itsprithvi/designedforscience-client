import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	counter,
	group,
	panel,
	polygon,
	rect,
	segment,
	text,
	vector
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-beginner.md
 * No physics kit yet: the Moon ground, hammer and feather are polygons, the
 * astronaut is a `person` counter squeezed with scaleX, and the tubes are
 * `group` boxes. The hammer and feather are drawn once at the hand (1.6 m)
 * and moved down with `ty`, so they slide between states. Heights are
 * measured from the bottom of each object: 1.6 m at y 150, ground at y 400.
 */

type Entities = Record<string, Entity>;

// ---- Physics ---------------------------------------------------------------

/** Moon gravity in m/s². */
const G_MOON = 1.62;
/** Earth gravity in m/s². */
const G_EARTH = 9.8;
/** Drop height in m. */
const H0 = 1.6;
const M_HAMMER = 1.32;
const M_FEATHER = 0.03;

/** Height above the ground after t seconds (never below 0): 1.6 − 0.81t². */
const heightAt = (t: number) => Math.max(0, H0 - (G_MOON / 2) * t * t);
/** Falling speed after t seconds: 1.62t. */
const speedAt = (t: number) => G_MOON * t;
/** Time to land, about 1.41 s. */
const T_LAND = Math.sqrt((2 * H0) / G_MOON);
const V_LAND = speedAt(T_LAND);
/** The same drop on Earth with no air, about 0.57 s. */
const T_EARTH = Math.sqrt((2 * H0) / G_EARTH);
const RATIO = Math.round(M_HAMMER / M_FEATHER);

const PULL_HAMMER = Number((M_HAMMER * G_MOON).toFixed(2)); // 2.14 N
const PULL_FEATHER = Number((M_FEATHER * G_MOON).toPrecision(3)); // 0.0486 N
const ACC_HAMMER = (PULL_HAMMER / M_HAMMER).toFixed(2);
const ACC_FEATHER = (PULL_FEATHER / M_FEATHER).toFixed(2);

const fmtT = (t: number) => `${t.toFixed(2)} s`;
const fmtH = (h: number) => `${h.toFixed(2)} m`;
const fmtV = (v: number) => `${v.toFixed(1)} m/s`;

const START_METRICS = { time: '0 s', height: `${H0} m`, speed: '0 m/s' };
const LANDED_METRICS = { time: fmtT(T_LAND), height: '0 m', speed: fmtV(V_LAND) };

// ---- Layout ----------------------------------------------------------------

/** Identity frame: vectors in scene units. */
const F = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

const GROUND_Y = 400;
const HAND_Y = 150;
const PX_PER_M = (GROUND_Y - HAND_Y) / H0;
const yOf = (h: number) => GROUND_Y - h * PX_PER_M;

const HX = 390; // hammer centre
const FX = 475; // feather centre

const moonGround = (): Entities => ({
	ground: polygon([0, GROUND_Y, 800, GROUND_Y, 800, 450, 0, 450], {
		tone: 'muted',
		fill: 0.45,
		width: 2
	}),
	place: text(730, 426, 'Moon', { size: 16, tone: 'muted' })
});

/** Height ruler on the left: 0 m at the ground, 1.6 m at the hand. */
function ruler(): Entities {
	const RX = 110;
	const out: Entities = {
		rl: segment(RX, GROUND_Y, RX, HAND_Y, { tone: 'ink', width: 2 })
	};
	for (let i = 0; i <= 8; i++) {
		const h = i * 0.2;
		const y = yOf(h);
		const major = i % 2 === 0;
		out[`rt${i}`] = segment(RX - (major ? 8 : 5), y, RX + (major ? 8 : 5), y, {
			tone: major ? 'ink' : 'muted',
			width: major ? 2 : 1.5
		});
		if (major)
			out[`rn${i}`] = text(RX - 14, y, `${Number(h.toFixed(1))} m`, {
				size: 14,
				anchor: 'end',
				bold: false
			});
	}
	return out;
}

/** The astronaut with an arm held out to 1.6 m. */
const astronaut = (): Entities => ({
	astro: counter(260, 254, {
		r: 146,
		style: 'person',
		tone: 'muted',
		scaleX: 0.65,
		origin: [260, 254]
	}),
	arm: segment(312, 238, 360, 156, { tone: 'muted', width: 10 }),
	hand: counter(362, 152, { r: 7, tone: 'muted' })
});

/** A feather standing on (cx, by), h tall. */
function feather(
	id: string,
	cx: number,
	by: number,
	h: number,
	o: { tx?: number; ty?: number } = {}
): Entities {
	const w = h * 0.3;
	return {
		[`${id}v`]: polygon(
			[
				cx,
				by,
				cx - w * 0.15,
				by - h * 0.16,
				cx - w / 2,
				by - h * 0.45,
				cx - w * 0.4,
				by - h * 0.8,
				cx,
				by - h,
				cx + w * 0.45,
				by - h * 0.76,
				cx + w / 2,
				by - h * 0.4,
				cx + w * 0.15,
				by - h * 0.16
			],
			{ tone: 'given', fill: 0.35, width: 1.6, ...o }
		),
		[`${id}q`]: segment(cx, by, cx, by - h * 0.92, { tone: 'ink', width: 1.5, ...o })
	};
}

/** Hammer and feather, bottoms at the hand, moved by (tx, ty). */
function objects(tx: { h: number; f: number }, ty: number): Entities {
	const by = HAND_Y;
	const mh = { tx: tx.h, ty };
	const mf = { tx: tx.f, ty };
	return {
		hHead: rect(HX - 23, by - 56, 46, 20, { tone: 'ink', fill: 0.85, width: 2, ...mh }),
		hHandle: rect(HX - 4, by - 36, 8, 36, { tone: 'accent', fill: 0.7, width: 1.6, ...mh }),
		hMass: text(HX, by - 72, `${M_HAMMER} kg`, { size: 15, ...mh }),
		...feather('fe', FX, by, 50, mf),
		fMass: text(FX, by - 66, `${M_FEATHER} kg`, { size: 15, ...mf })
	};
}

/** Objects at height h (in m) on the Moon. */
const objectsAt = (h: number) => objects({ h: 0, f: 0 }, (H0 - h) * PX_PER_M);

const moonScene = (): Entities => ({
	...moonGround(),
	...ruler(),
	...astronaut(),
	...objectsAt(H0)
});

const question = (): Entities => ({
	q: text(640, 170, 'Which lands first?', { size: 26, tone: 'unknown' }),
	qMark: text(640, 240, '?', { size: 56, tone: 'unknown' })
});

const CHOICES = ['The hammer', 'The feather', 'They land together', 'The feather floats away'];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		const right = i === 2;
		out[`ans${i}`] = card(640, 125 + i * 65, c, {
			w: 260,
			h: 50,
			size: 16,
			tone: revealed ? (right ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

/** Step 3: the drop after t seconds, with a dot every 0.2 s. */
function dropScene(t: number): Entities {
	const h = heightAt(t);
	const out: Entities = {
		...moonScene(),
		...objectsAt(h),
		level: segment(HX - 30, yOf(h), FX + 20, yOf(h), { tone: 'result', width: 2, dashed: true }),
		trailL: text(590, 115, 'every 0.2 s', { size: 14, tone: 'muted', bold: false })
	};
	for (let i = 0; i * 0.2 <= T_LAND; i++) {
		if (i * 0.2 > t + 1e-6) break;
		out[`trail${i}`] = counter(590, yOf(heightAt(i * 0.2)), { r: 5, tone: 'muted' });
	}
	return out;
}

// ---- Step 4: tubes on Earth ------------------------------------------------

const TUBE_TOP_BY = 125; // bottom of the objects at the start
const TUBE_PX_PER_M = 260;
const FALL_04 = (G_EARTH / 2) * 0.4 * 0.4; // 0.784 m in 0.4 s without air
const FEATHER_AIR_FALL = 0.2; // a feather in air drifts down slowly

function tube(id: string, cx: number, air: boolean, name: string): Entities {
	const fall = TUBE_TOP_BY + FALL_04 * TUBE_PX_PER_M;
	const fby = TUBE_TOP_BY + (air ? FEATHER_AIR_FALL : FALL_04) * TUBE_PX_PER_M;
	const out: Entities = {
		[`${id}tube`]: group(cx, 250, 110, 300, { style: 'box', tone: air ? 'blue' : 'muted' }),
		[`${id}name`]: text(cx, 75, name, { size: 16, tone: air ? 'blue' : 'ink' }),
		[`${id}coin`]: counter(cx - 22, fall - 11, { r: 11, style: 'coin', tone: 'given' }),
		...feather(`${id}f`, cx + 22, fby, 36)
	};
	if (air) {
		out[`${id}air`] = vector(F, [cx + 22, fby - 38], [cx + 22, fby - 72], {
			tone: 'blue',
			width: 2.5
		});
		out[`${id}airL`] = text(cx + 70, fby - 55, 'air pushes up', {
			size: 14,
			anchor: 'start',
			tone: 'blue'
		});
	}
	return out;
}

function tubesScene(air: boolean): Entities {
	return {
		earth: polygon([0, GROUND_Y, 800, GROUND_Y, 800, 450, 0, 450], {
			tone: 'teal',
			fill: 0.3,
			width: 2
		}),
		place: text(730, 426, 'Earth', { size: 16, tone: 'teal' }),
		...tube('L', 230, air, air ? 'with air' : 'air pumped out'),
		...tube('R', 570, false, 'air pumped out'),
		after: text(400, 250, 'after 0.4 s', { size: 16, tone: 'muted' })
	};
}

// ---- Step 5: weight arrows -------------------------------------------------

const HX5 = 130;
const FX5 = 270;

function weightScene(): Entities {
	return {
		...objects({ h: HX5 - HX, f: FX5 - FX }, 0),
		wH: vector(F, [HX5, HAND_Y], [HX5, 405], { tone: 'accent', width: 4 }),
		wHb1: segment(HX5 - 13, 282, HX5 + 13, 268, { tone: 'ink', width: 2.5 }),
		wHb2: segment(HX5 - 13, 294, HX5 + 13, 280, { tone: 'ink', width: 2.5 }),
		wHL: text(HX5 + 16, 360, `${PULL_HAMMER} N`, { size: 16, anchor: 'start', tone: 'accent' }),
		wF: vector(F, [FX5, HAND_Y], [FX5, HAND_Y + 30], { tone: 'accent', width: 3 }),
		wFL: text(FX5 + 12, HAND_Y + 22, `${PULL_FEATHER} N`, {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		work: panel(
			370,
			70,
			410,
			[
				`pull on hammer: ${M_HAMMER} kg × ${G_MOON} = ${PULL_HAMMER} N`,
				`pull on feather: ${M_FEATHER} kg × ${G_MOON} = ${PULL_FEATHER} N`,
				'speed-up = pull ÷ mass',
				`hammer: ${PULL_HAMMER} ÷ ${M_HAMMER} = ${ACC_HAMMER} m/s²`,
				`feather: ${PULL_FEATHER} ÷ ${M_FEATHER} = ${ACC_FEATHER} m/s²`
			],
			{ size: 16, lineH: 40 }
		),
		same: text(575, 335, `${RATIO}× the pull, ${RATIO}× the mass`, { size: 18, tone: 'result' }),
		same2: text(575, 368, `both speed up by ${G_MOON} m/s²`, { size: 18, tone: 'result' })
	};
}

// ---- Step 6: module cards --------------------------------------------------

/** A module card: coloured band with the number, the title, then a one-line hook. */
function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 176;
	const h = 170;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 64 + i * 22, t, { size: 16 });
	});
	const hy = top + 64 + title.length * 22 + 14;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 15, bold: false });
	});
	return out;
}

const ROW1 = [118, 306, 494, 682];
const ROW2 = [212, 400, 588];

const recapScene = (): Entities => ({
	...moduleCard('m00', ROW1[0]!, 30, 'given', '00', ['Measuring'], ['units, sizes', 'and errors']),
	...moduleCard('m01', ROW1[1]!, 30, 'result', '01', ['Motion'], ['speed and', 'acceleration']),
	...moduleCard('m02', ROW1[2]!, 30, 'unknown', '02', ['Forces'], ["Newton's laws"]),
	...moduleCard('m03', ROW1[3]!, 30, 'accent', '03', ['Energy'], []),
	...moduleCard('m04', ROW2[0]!, 230, 'blue', '04', ['Heat'], []),
	...moduleCard('m05', ROW2[1]!, 230, 'teal', '05', ['Waves, sound', 'and light'], []),
	...moduleCard('m06', ROW2[2]!, 230, 'given', '06', ['Electricity and', 'magnetism'], [])
});

// ---- Lesson ----------------------------------------------------------------

const lesson: LessonInput = {
	id: 'hook-beginner',
	title: 'The hammer and the feather',
	summary: 'An astronaut drops a hammer and a feather on the Moon. Which one lands first?',
	level: 'beginner',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'time', label: 'Time' },
		{ key: 'height', label: 'Height' },
		{ key: 'speed', label: 'Speed' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A hammer and a feather on the Moon',
			body: [
				`In 1971 an astronaut on the Moon held out a <b>hammer</b> (${M_HAMMER} kg) and a <b>falcon feather</b> (${M_FEATHER} kg), and let go of both at the same moment, from ${H0} m up.`,
				`The hammer is ${RATIO} times heavier. Which one reached the ground first?`
			],
			changes: ['+ Moon ground', '+ astronaut, hammer, feather', '+ question'],
			metrics: START_METRICS,
			scene: { entities: { ...moonScene(), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Which lands first?',
			body: [
				'Think about dropping a coin and a feather in your room. Now make a guess for the Moon.'
			],
			revealBody: [
				`They <b>land together</b>, ${T_LAND.toFixed(1)} seconds later. The astronaut said: 'Mr Galileo was correct.' Drag time forward and watch.`
			],
			changes: ['+ answer cards'],
			metrics: START_METRICS,
			predict: {
				question: 'On the Moon, which lands first?',
				choices: [
					{
						text: 'The hammer: it is heavier',
						hint: 'The hammer is pulled harder, yes. But a heavier thing is also harder to get moving. Which wins?'
					},
					{
						text: 'The feather: it is lighter',
						hint: 'Nothing pushes the feather down faster than the hammer. It has no engine.'
					},
					{ text: 'They land together', correct: true },
					{
						text: 'The feather floats away',
						hint: 'The Moon has gravity: it is why astronauts come back down when they jump. And there is no air to carry the feather.'
					}
				]
			},
			scene: {
				entities: {
					...moonScene(),
					q: text(640, 60, 'Which lands first?', { size: 22, tone: 'unknown' }),
					...answerCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...moonScene(),
									q: text(640, 60, 'They land together', { size: 22, tone: 'result' }),
									...answerCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Let go',
			chapter: 'explore',
			title: 'Side by side all the way down',
			body: [
				'Drag the slider to move time forward. The hammer and the feather stay <b>level the whole way</b>. Both start slowly and speed up.',
				`They land after about <b>${T_LAND.toFixed(1)} seconds</b>, moving at ${V_LAND.toFixed(1)} m/s. On Earth, with no air, the same drop would take only ${T_EARTH.toFixed(2)} s, because Earth pulls harder.`
			],
			changes: ['+ slider', '+ trail dots', '− answer cards'],
			metrics: { time: fmtT(0), height: fmtH(H0), speed: fmtV(0) },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 1.4, step: 0.05, value: 0 }]
			},
			scene: { entities: dropScene(0) },
			live: (v) => {
				const t = Math.min(1.4, Math.max(0, Number(v.t)));
				return {
					scene: { entities: dropScene(t) },
					metrics: { time: fmtT(t), height: fmtH(heightAt(t)), speed: fmtV(speedAt(t)) }
				};
			}
		},
		{
			short: 'Why feathers float',
			chapter: 'insight',
			title: 'Blame the air',
			body: [
				'On Earth, the feather falls slowly because it has to push its way through <b>air</b>. Air pushes back on a wide, light feather much more than on a small, heavy coin.',
				'Pump the air out of a tube and a feather drops like a stone. The Moon has no air, so it is a perfect test.'
			],
			callout: {
				kind: 'warn',
				text: '"Heavy things fall faster" is really "air slows light, wide things more". Without air, every object falls the same way.'
			},
			changes: ['− Moon', '+ two tubes', '+ air-resistance arrows', '+ toggle'],
			metrics: { time: '0.4 s', height: '—', speed: '—' },
			interact: {
				kind: 'toggle',
				key: 'air',
				label: 'Left tube',
				value: 'air',
				options: [
					{ value: 'air', label: 'With air' },
					{ value: 'none', label: 'No air' }
				]
			},
			scene: { entities: tubesScene(true) },
			live: (v) => ({ scene: { entities: tubesScene(String(v.air) !== 'none') } })
		},
		{
			short: 'Why the same?',
			chapter: 'derive',
			title: 'Pulled harder, but harder to move',
			body: [
				`The Moon pulls the hammer ${RATIO} times harder. But the hammer has ${RATIO} times more mass, so it is ${RATIO} times harder to speed up. The two effects <b>cancel exactly</b>.`,
				`So both speed up by ${G_MOON} m/s every second. You will meet this rule properly as <b>F = ma</b>.`
			],
			changes: ['− tubes', '+ weight arrows', '+ panel'],
			metrics: LANDED_METRICS,
			scene: { entities: weightScene() }
		},
		{
			short: 'Your Beginner path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just measured a fall, described it with numbers and explained it with forces. That is the whole method of physics, and the Beginner layer teaches each part properly.',
				"<b>Don't trust what things seem to do. Test it.</b>"
			],
			callout: {
				kind: 'next',
				text: 'Start with what physics is: noticing, measuring and predicting.'
			},
			changes: ['− panel', '+ module cards'],
			metrics: LANDED_METRICS,
			scene: { entities: recapScene() }
		}
	]
};

export default lesson;
