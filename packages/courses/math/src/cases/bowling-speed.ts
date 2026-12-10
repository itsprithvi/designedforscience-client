import type { Entity } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	panel,
	polygon,
	rect,
	ruler,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/bowling-speed.md
 * Pitch scene (side view): ground at y 340, stumps at x 120 and 680.
 * Zoom scene: a ruler 0–24 cm at x 40, 20 scene units per cm; photo 1 at 2 cm.
 * The ball keeps the id `ball` so it flies from the pitch onto the ruler and back.
 */

type Entities = Record<string, Entity>;

const GROUND = 340;
const RX = 40;
const PER_CM = 20;
const cmX = (cm: number) => RX + cm * PER_CM;
const BALL_Y = 262;

/** Three stumps and a bail at x. */
function stumps(id: string, x: number): Entities {
	const out: Entities = {};
	[-6, 0, 6].forEach((dx, i) => {
		out[`${id}${i}`] = segment(x + dx, GROUND - 4, x + dx, GROUND - 52, {
			tone: 'given',
			width: 3
		});
	});
	out[`${id}Bail`] = segment(x - 9, GROUND - 54, x + 9, GROUND - 54, { tone: 'given', width: 3 });
	return out;
}

function camera(): Entities {
	return {
		cam: rect(372, 382, 44, 28, { tone: 'ink', fill: 0.55 }),
		camLens: circle(424, 396, 9, { tone: 'ink', filled: true }),
		camL: text(470, 396, 'fast camera', { size: 14, tone: 'muted', anchor: 'start', bold: false })
	};
}

function pitch(ball: [number, number], path: number[]): Entities {
	return {
		grass: rect(30, GROUND, 740, 70, { tone: 'teal', fill: 0.22, width: 0 }),
		strip: rect(110, GROUND - 4, 580, 8, { tone: 'given', fill: 0.45, width: 0 }),
		...stumps('sA', 120),
		...stumps('sB', 680),
		bowler: counter(170, GROUND - 42, { style: 'person', r: 40, tone: 'teal' }),
		batter: counter(632, GROUND - 42, { style: 'person', r: 40, tone: 'blue' }),
		bat: segment(652, GROUND - 6, 668, GROUND - 46, { tone: 'accent', width: 7 }),
		path: polygon(path, { open: true, dashed: true, tone: 'muted', width: 2 }),
		ball: counter(ball[0], ball[1], { r: 7, tone: 'error' }),
		...camera()
	};
}

const FLIGHT = [196, 270, 520, GROUND - 6, 640, 304];

const board = (value: string, tone: 'unknown' | 'result') => ({
	board: card(400, 80, value, { w: 260, h: 84, size: 34, tone })
});

/** The ruler with photo 1 at 2 cm and photo 2 `gap` cm further on. */
function zoom(gap: number): Entities {
	const x0 = cmX(2);
	const x1 = cmX(2 + gap);
	return {
		rule: ruler(RX, 300, 480, 0, 24, { major: 2, minor: 2, unit: 'cm' }),
		ball0: counter(x0, BALL_Y, { r: 20, tone: 'error', alpha: 0.35 }),
		ball: counter(x1, BALL_Y, { r: 20, tone: 'error' }),
		p1L: text(x0 + 10, 218, 'photo 1', { size: 16, tone: 'muted', anchor: 'end' }),
		p2L: text(x1 - 10, 218, 'photo 2', { size: 16, tone: 'ink', anchor: 'start' }),
		gapA: segment(x0, 180, x1, 180, { tone: 'given', width: 2, arrow: 'both' }),
		gapL: text((x0 + x1) / 2, 158, `${fmt(gap, 2)} cm`, { size: 18, tone: 'given' }),
		apart: text(cmX(12), 80, 'photos $\\frac{1}{250}$ s apart', { size: 22, tone: 'ink' }),
		...camera()
	};
}

const fmt = (v: number, dp: number) => {
	const s = v.toFixed(dp);
	return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
};

const STEP3 = [
	'16.67 cm = 0.1667 m',
	'speed = distance ÷ time',
	'$= 0.1667 \\div 0.004$',
	'≈ 41.7 m/s'
];

const caseStudy: CaseStudyInput = {
	category: 'sport',
	uses: ['rates-and-speed', 'units-of-measurement', 'decimal-operations'],
	lesson: {
		id: 'bowling-speed',
		title: 'How fast was that ball?',
		summary:
			'A fast camera, two photos and one division turn a cricket ball\'s flight into "150 km/h" on the big screen.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'dist', label: 'Distance' },
			{ key: 'time', label: 'Time' },
			{ key: 'ms', label: 'm/s' },
			{ key: 'kmh', label: 'km/h' }
		],
		steps: [
			{
				short: 'Speed board',
				chapter: 'problem',
				title: 'How fast was that ball?',
				body: [
					"A fast bowler runs in and bowls. A moment later, the big screen shows the ball's speed in <b>km/h</b> (kilometres per hour).",
					'Nobody chased the ball with a stopwatch. So how does the system know the speed?'
				],
				changes: ['+ pitch and stumps', '+ bowler and batter', '+ speed board "? km/h"'],
				metrics: { dist: '?', time: '?', ms: '?', kmh: '?' },
				scene: { entities: { ...pitch([400, 300], FLIGHT), ...board('? km/h', 'unknown') } }
			},
			{
				short: 'Two photos',
				chapter: 'explore',
				title: 'A camera takes 250 photos a second',
				body: [
					'A fast camera beside the pitch takes 250 photos every second. So two photos in a row are $\\frac{1}{250}$ of a second apart.',
					'$\\frac{1}{250} = 1 \\div 250 = 0.004$ s. In that tiny time, the ball moved <b>16.67 cm</b> (centimetres) along the ruler.'
				],
				callout: {
					kind: 'concept',
					text: 'Speed is the distance travelled in each unit of time. Metres per second (m/s) means metres travelled in each second.'
				},
				changes: ['− pitch', '+ ruler', '+ ball in photo 1 and photo 2', '+ gap 16.67 cm'],
				metrics: { dist: '16.67 cm', time: '0.004 s', ms: '?', kmh: '?' },
				scene: { entities: zoom(16.67) }
			},
			{
				short: 'Metres per second',
				chapter: 'derive',
				title: 'Speed = distance ÷ time',
				body: [
					'First, put the distance in metres. 100 cm make 1 m, so 16.67 cm = 0.1667 m.',
					'Speed is distance ÷ time: $0.1667 \\div 0.004 \\approx 41.7$. The ball travels about <b>41.7 metres every second</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Dividing by 0.004 is the same as multiplying by 250: $0.1667 \\times 250 = 41.675$.'
				},
				changes: ['+ panel'],
				metrics: { dist: '16.67 cm', time: '0.004 s', ms: 41.7, kmh: '?' },
				scene: {
					entities: {
						...zoom(16.67),
						apart: text(cmX(12), 80, 'photos $\\frac{1}{250}$ s apart', { size: 22, tone: 'ink' }),
						calc: panel(530, 40, 250, STEP3, { highlight: 3 })
					}
				}
			},
			{
				short: 'To km/h',
				chapter: 'predict',
				title: 'What is that in km/h?',
				body: [
					'The big screen does not show m/s. It shows km/h: the kilometres the ball would travel in one hour.'
				],
				revealBody: [
					'In one hour (3,600 seconds) the ball would go about $41.7 \\times 3600 \\approx 150{,}000$ m. That is <b>150 km</b>, so the speed is about 150 km/h.'
				],
				changes: ['+ pitch', '− ruler and panel', '~ board "? km/h" → "150 km/h"'],
				metrics: { dist: '16.67 cm', time: '0.004 s', ms: 41.7, kmh: '?' },
				predict: {
					question: '41.7 m/s is about how many km/h?',
					choices: [
						{
							text: 'about 41.7 km/h',
							hint: 'A kilometre is 1,000 metres and an hour is 3,600 seconds. Changing both units changes the number.'
						},
						{
							text: 'about 12 km/h',
							hint: 'That is slower than a bicycle. In a whole hour, would the ball go more or less than 41.7 km?'
						},
						{ text: 'about 150 km/h', correct: true },
						{
							text: 'about 2,500 km/h',
							hint: 'That is $41.7 \\times 60$: metres in one minute, not kilometres in one hour.'
						}
					]
				},
				scene: { entities: predictScene(false) },
				live: ({ revealed }) => ({
					scene: { entities: predictScene(Boolean(revealed)) },
					metrics: {
						dist: '16.67 cm',
						time: '0.004 s',
						ms: 41.7,
						kmh: revealed ? 150 : '?'
					}
				})
			},
			{
				short: 'Why × 3.6',
				chapter: 'derive',
				title: 'Why multiply by 3.6?',
				body: [
					'Picture something moving at 1 m/s. In one hour, 3,600 seconds, it goes 3,600 m, which is 3.6 km. So <b>1 m/s = 3.6 km/h</b>.',
					'Every m/s is worth 3.6 km/h: $41.675 \\times 3.6 \\approx 150$ km/h. That is the number on the big screen.'
				],
				callout: {
					kind: 'warn',
					text: 'From m/s to km/h, multiply by 3.6. From km/h to m/s, divide by 3.6. Check: the km/h number is always the bigger one.'
				},
				changes: ['− pitch', '+ table: 1 m/s for a second, a minute, an hour', '+ panel'],
				metrics: { dist: '16.67 cm', time: '0.004 s', ms: 41.7, kmh: 150 },
				scene: {
					entities: {
						...board('150 km/h', 'result'),
						given: text(400, 152, '41.7 m/s', { size: 20, tone: 'given' }),
						units: table(
							30,
							200,
							[
								['time', 'distance'],
								['1 second', '1 m'],
								['1 minute = 60 s', '60 m'],
								['1 hour = 3,600 s', '3,600 m = 3.6 km']
							],
							{ colW: [180, 200], rowH: 44 }
						),
						calc: panel(
							430,
							200,
							340,
							[
								'1 m/s → 3,600 m in an hour',
								'3,600 m = 3.6 km',
								'so 1 m/s = 3.6 km/h',
								'$41.675 \\times 3.6 \\approx 150$ km/h'
							],
							{ highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Other bowlers',
				chapter: 'explore',
				title: 'Spinners and fast bowlers',
				body: [
					"Drag the slider to change how far the ball moves between two photos. Watch both speeds change. A spin bowler's ball moves about 5.5 cm between photos: about 50 km/h.",
					'The pitch is about 20 m long. So even a 150 km/h ball reaches the batter in <b>under half a second</b>.'
				],
				callout: {
					kind: 'insight',
					text: 'Here every 1 cm of gap means 9 km/h: 1 cm in 0.004 s is 2.5 m/s, and $2.5 \\times 3.6 = 9$.'
				},
				changes: ['+ ruler and ball', '+ slider for the gap', '+ panel that updates'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'gap', label: 'Gap between photos (cm)', min: 4, max: 20, step: 0.5, value: 10 }
					]
				},
				scene: sliderScene(10),
				metrics: sliderMetrics(10),
				live: (vars) => ({
					scene: sliderScene(Number(vars.gap)),
					metrics: sliderMetrics(Number(vars.gap))
				})
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Speed = distance ÷ time.</li><li>Photos $\\frac{1}{250}$ s apart: 16.67 cm in 0.004 s is about 41.7 m/s.</li><li>1 m/s = 3.6 km/h, because an hour has 3,600 seconds and a kilometre has 1,000 metres.</li></ul>',
					'<b>Maths used:</b> rates and speed (distance ÷ time), converting units (cm to m, m/s to km/h) and dividing decimals.'
				],
				changes: ['+ pitch', '~ board shows 150 km/h'],
				metrics: { dist: '16.67 cm', time: '0.004 s', ms: 41.7, kmh: 150 },
				scene: {
					entities: {
						...pitch([640, 304], FLIGHT),
						...board('150 km/h', 'result'),
						given: text(400, 152, '$41.7$ m/s $\\times 3.6 \\approx 150$ km/h', {
							size: 20,
							tone: 'ink'
						})
					}
				}
			}
		]
	}
};

function predictScene(revealed: boolean): Entities {
	return {
		...pitch([640, 304], FLIGHT),
		...(revealed ? board('150 km/h', 'result') : board('? km/h', 'unknown')),
		given: text(400, 152, '41.7 m/s', { size: 20, tone: 'given' })
	};
}

function sliderScene(gap: number) {
	const m = gap / 100;
	const ms = m / 0.004;
	return {
		entities: {
			...zoom(gap),
			apart: text(cmX(12), 80, 'photos $\\frac{1}{250}$ s apart', { size: 22, tone: 'ink' }),
			calc: panel(
				530,
				40,
				250,
				[
					`gap = ${fmt(gap, 1)} cm = ${fmt(m, 3)} m`,
					`$\\text{speed} = ${fmt(m, 3)} \\div 0.004$`,
					`$= ${fmt(ms, 2)}$ m/s`,
					`$= ${fmt(ms * 3.6, 1)}$ km/h`
				],
				{ highlight: 3 }
			),
			pitchT: text(655, 250, `20 m pitch: ${fmt(20 / ms, 2)} s`, { size: 18, tone: 'result' })
		}
	};
}

function sliderMetrics(gap: number) {
	const ms = gap / 100 / 0.004;
	return {
		dist: `${fmt(gap, 1)} cm`,
		time: '0.004 s',
		ms: fmt(ms, 2),
		kmh: fmt(ms * 3.6, 1)
	};
}

export default caseStudy;
