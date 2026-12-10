import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	group,
	panel,
	polygon,
	rect,
	segment,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-advanced.md
 * The satellite clock keeps the ids sc* throughout: it rides on the satellite
 * in steps 1–2, moves out beside the ground clock in step 3, and flies back
 * onto the satellite in step 4. The satellite parts keep sat* ids.
 */

type Entities = Record<string, Entity>;

/** Clock gain per day (μs) and the map error it causes (km). */
const GAIN = 38.5;
const KM_PER_US = 0.29979;
const r1 = (v: number) => Math.round(v * 10) / 10;
const gapOf = (d: number) => r1(GAIN * d);
const errOf = (d: number) => r1(GAIN * d * KM_PER_US);
const f1 = (v: number) => v.toFixed(1);

/** A frame whose units are scene units, for `vector`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** A clock face: a filled circle with an hour hand at 10 and a minute hand at 12. */
function clock(id: string, cx: number, cy: number, r: number, tone: Tone): Entities {
	const a = (-150 * Math.PI) / 180;
	const w = Math.max(2, r / 9);
	return {
		[`${id}Face`]: circle(cx, cy, r, { tone, filled: true }),
		[`${id}Hour`]: segment(cx, cy, cx + Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.5, {
			width: w * 1.3
		}),
		[`${id}Min`]: segment(cx, cy, cx, cy - r * 0.78, { width: w })
	};
}

/** The satellite: a body box with two solar panels and the clock on it. */
function satellite(cx: number, cy: number): Entities {
	return {
		satL: rect(cx - 85, cy - 10, 55, 20, { tone: 'blue', fill: 0.5 }),
		satR: rect(cx + 30, cy - 10, 55, 20, { tone: 'blue', fill: 0.5 }),
		satBody: group(cx, cy, 50, 40, { style: 'box', tone: 'accent', filled: true }),
		...clock('sc', cx, cy, 13, 'accent')
	};
}

// Steps 1–2: Earth bottom-left, satellite up high, question on the right.
const SAT: [number, number] = [360, 95];

function orbitScene(): Entities {
	return {
		earth: counter(150, 345, { r: 80, tone: 'blue' }),
		earthL: text(150, 355, 'Earth', { size: 18 }),
		phone: rect(205, 268, 14, 22, { tone: 'ink', fill: 0.85 }),
		phoneL: text(232, 300, 'your phone', { size: 16, anchor: 'start' }),
		satLabel: text(SAT[0], 48, 'GPS satellite', { size: 16 }),
		...satellite(SAT[0], SAT[1]),
		alt: text(SAT[0], 140, '20,200 km up', { size: 16, tone: 'muted' }),
		signal: segment(348, 162, 224, 264, { tone: 'accent', dashed: true, arrow: 'end', width: 2.5 })
	};
}

const question = (answer?: string): Entities => ({
	q1: text(630, 72, '38 μs a day:', { size: 22, tone: 'unknown' }),
	q2: text(630, 108, 'does it matter?', { size: 22, tone: 'unknown' }),
	q3: text(630, 150, answer ? `map error ≈ ${answer}` : 'map error = ?', {
		size: 24,
		tone: answer ? 'result' : 'unknown'
	})
});

const CHOICES = ['About 1 cm', 'About 1 m', 'About 100 m', 'More than 10 km'];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		const right = i === 3;
		out[`ans${i}`] = card(630, 210 + i * 56, c, {
			w: 260,
			h: 44,
			size: 17,
			tone: revealed ? (right ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

// Step 3: map strip with a km ruler; clocks on the right.
const X0 = 70;
const PX_PER_KM = 4.2;
const ROAD = 170;

function mapScene(d: number): Entities {
	const gap = gapOf(d);
	const err = errOf(d);
	const rx = X0 + err * PX_PER_KM;
	const out: Entities = {
		mapL: text(260, 55, 'city map', { size: 16, tone: 'muted' }),
		map: group(260, 170, 440, 180, { style: 'box', tone: 'muted' }),
		st0: segment(40, 125, 480, 125, { tone: 'muted', width: 2 }),
		st1: segment(40, 215, 480, 215, { tone: 'muted', width: 2 }),
		road: segment(40, ROAD, 480, ROAD, { tone: 'muted', width: 4 })
	};
	for (let i = 0; i < 7; i++) {
		const x = 100 + i * 60;
		out[`av${i}`] = segment(x, 80, x, 260, { tone: 'muted', width: 2 });
	}
	// Ruler 0–90 km.
	const R = 300;
	out.ruler = segment(X0, R, X0 + 90 * PX_PER_KM, R, { width: 2.5 });
	for (let k = 0; k <= 9; k++) {
		const x = X0 + k * 10 * PX_PER_KM;
		out[`tick${k}`] = segment(x, R - 6, x, R + 6, { width: 2 });
		if (k % 2 === 0) out[`tickL${k}`] = text(x, R + 22, String(k * 10), { size: 14 });
	}
	out.rulerU = text(X0 + 90 * PX_PER_KM + 14, R, 'km', { size: 14, anchor: 'start' });

	out.errLine = segment(X0, ROAD, rx, ROAD, { tone: 'error', width: 3, dashed: true });
	out.you = counter(X0, ROAD, { r: 10, tone: 'blue' });
	out.youL = text(X0 - 10, 195, 'where you are', { size: 15, tone: 'blue', anchor: 'start' });
	out.gps = counter(rx, ROAD, { r: 10, tone: 'error' });
	const right = rx > 300;
	out.gpsL = text(right ? rx + 10 : rx - 10, 145, 'where GPS says', {
		size: 15,
		tone: 'error',
		anchor: right ? 'end' : 'start'
	});
	out.caption = text(260, 372, `after ${d === 1 ? '1 day' : `${d} days`}: ${f1(err)} km off`, {
		size: 20,
		tone: 'error'
	});

	Object.assign(out, clock('gc', 575, 150, 45, 'blue'), clock('sc', 715, 150, 45, 'accent'));
	out.gcL = text(575, 222, 'ground', { size: 16 });
	out.scL = text(715, 222, 'satellite', { size: 16 });
	out.gapT = text(645, 282, 'satellite clock ahead by', { size: 17 });
	out.gapV = text(645, 318, `${f1(gap)} μs`, { size: 26, tone: 'accent' });
	return out;
}

// Step 4: satellite with its two effects, worked panel on the right.
const SAT4: [number, number] = [170, 250];

function effectsScene(): Entities {
	return {
		satLabel: text(SAT4[0], 300, 'GPS satellite', { size: 16 }),
		...satellite(SAT4[0], SAT4[1]),
		grav: vector(S, [SAT4[0], 222], [SAT4[0], 110], { tone: 'result', width: 4 }),
		gravL1: text(SAT4[0], 62, 'weaker gravity up high:', { size: 17, tone: 'result' }),
		gravL2: text(SAT4[0], 88, '+45.7 μs a day', { size: 17, tone: 'result' }),
		speed: vector(S, [262, 250], [372, 250], { tone: 'error', width: 4 }),
		speedL1: text(200, 345, 'moving fast (3.87 km/s):', { size: 17, tone: 'error' }),
		speedL2: text(200, 371, '−7.2 μs a day', { size: 17, tone: 'error' }),
		work: panel(
			392,
			110,
			385,
			[
				'moving clocks run slow: −7.2 μs',
				'clocks higher in gravity run fast: +45.7 μs',
				'together: +38.5 μs a day',
				'light goes 300 m each μs',
				'38.5 × 0.3 km ≈ 11.5 km'
			],
			{ size: 16, lineH: 36, highlight: 2 }
		)
	};
}

/** A module card for the recap: coloured band with the number, title, then a one-line hook. */
function moduleCard(
	id: string,
	cx: number,
	w: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const top = 80;
	const h = 220;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 46, cx - w / 2, top + 46],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 23, num, { size: 24 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 76 + i * 22, t, { size: 16 });
	});
	const hy = top + 76 + title.length * 22 + 20;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 15, bold: false });
	});
	return out;
}

const DAY1 = { days: 1, gap: '38.5 μs', error: '?' };
const SOLVED = { days: 1, gap: '38.5 μs', error: '11.5 km' };

const lesson: LessonInput = {
	id: 'hook-advanced',
	title: 'The clocks in GPS satellites',
	summary:
		"Satellite clocks gain 38 millionths of a second a day. Does that tiny slip matter to your phone's map?",
	level: 'advanced',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'days', label: 'Days' },
		{ key: 'gap', label: 'Clock gap' },
		{ key: 'error', label: 'Map error' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A clock that runs fast in space',
			body: [
				'GPS satellites fly 20,200 km up. Each carries a very precise clock. Your phone works out where you are from <b>how long their signals take</b> to arrive.',
				'Up there, the satellite clocks run fast by <b>38 microseconds a day</b> (38 millionths of a second). If engineers ignored this, would your map notice?'
			],
			changes: ['+ Earth and phone', '+ satellite', '+ signal', '+ question'],
			metrics: DAY1,
			scene: { entities: { ...orbitScene(), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How far off after one day?',
			body: [
				'38 microseconds is far shorter than a blink, which takes about 100,000 microseconds. Make a guess.'
			],
			revealBody: ['About <b>11.5 km</b>, and it keeps growing every day. Drag the days forward.'],
			changes: ['+ answer cards'],
			metrics: DAY1,
			predict: {
				question: 'After one day, how far off would your position be?',
				choices: [
					{
						text: 'About 1 cm',
						hint: 'Think about how far a radio signal travels in one microsecond.'
					},
					{ text: 'About 1 m', hint: 'Bigger. The signal moves at the speed of light.' },
					{ text: 'About 100 m', hint: 'Bigger still: 38 microseconds is 38 × 300 m.' },
					{ text: 'More than 10 km', correct: true }
				]
			},
			scene: { entities: { ...orbitScene(), ...question(), ...answerCards(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: { ...orbitScene(), ...question('11.5 km'), ...answerCards(true) }
							},
							metrics: SOLVED
						}
					: {}
		},
		{
			short: 'Let the days pass',
			chapter: 'explore',
			title: 'A map that drifts away',
			body: [
				'Drag the slider. Every day the satellite clock gains about 38.5 μs, and the position error grows by about <b>11.5 km</b>.',
				'After a week you would be <b>80 km</b> away from where you are: a different city.'
			],
			changes: ['− answer cards', '+ map and dots', '+ clocks', '+ slider'],
			metrics: SOLVED,
			interact: {
				kind: 'slider',
				controls: [{ key: 'days', label: 'Days', min: 0, max: 7, step: 0.5, value: 1 }]
			},
			scene: { entities: mapScene(1) },
			live: (v) => {
				const d = Math.round(Number(v.days) * 2) / 2;
				return {
					scene: { entities: mapScene(d) },
					metrics: { days: d, gap: `${f1(gapOf(d))} μs`, error: `${f1(errOf(d))} km` }
				};
			}
		},
		{
			short: 'Where 38 μs comes from',
			chapter: 'derive',
			title: 'Two effects of relativity',
			body: [
				'Two strange facts of relativity pull in opposite ways. A <b>moving clock runs slow</b>, and a clock <b>higher up in gravity runs fast</b>. For GPS the second effect wins.',
				'Light travels 300 m in one microsecond, so every microsecond of clock error is 300 m of map error. That is why GPS clocks are deliberately set to tick slow before launch.'
			],
			callout: {
				kind: 'warn',
				text: '"Relativity only matters near the speed of light" is wrong. Tiny effects matter whenever you measure precisely, and GPS times signals to a few billionths of a second.'
			},
			changes: ['− map', '+ effect arrows', '+ panel'],
			metrics: SOLVED,
			scene: { entities: effectsScene() }
		},
		{
			short: 'Your Advanced path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just met a clock that ticks at a different rate depending on speed and height. The Advanced layer explains this and the other big surprises of modern physics: quantum physics, the nucleus, electronics and the history of the universe.',
				'<b>The deeper you look, the stranger the world gets, and the more precisely we can test it.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with the photoelectric effect: the experiment that showed light comes in lumps.'
			},
			changes: ['− panel', '+ module cards'],
			metrics: SOLVED,
			scene: {
				entities: {
					...moduleCard(
						'm15',
						110,
						170,
						'unknown',
						'15',
						['Quantum', 'physics'],
						['light in lumps,', 'waves of matter']
					),
					...moduleCard('m16', 300, 170, 'teal', '16', ['Nuclear and', 'particle physics'], []),
					...moduleCard(
						'm17',
						490,
						170,
						'error',
						'17',
						['Electronics'],
						['diodes, transistors,', 'logic']
					),
					...moduleCard('m18', 680, 170, 'blue', '18', ['Relativity and', 'the universe'], []),
					oneLine: text(400, 365, '38.5 μs a day → 11.5 km a day', { size: 22, tone: 'result' })
				}
			}
		}
	]
};

export default lesson;
