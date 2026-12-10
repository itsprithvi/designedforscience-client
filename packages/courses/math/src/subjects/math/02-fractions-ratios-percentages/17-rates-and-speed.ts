import type { Entity } from '@dfs/engine';
import {
	at,
	bar,
	circle,
	counter,
	group,
	jump,
	numberLine,
	panel,
	segment,
	text,
	type NumberLineEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/17-rates-and-speed.md
 * Each hour is a `jump` along a `numberLine` track. The train, car, timer
 * and clock are built from `group` boxes, counters, a `circle` and `segment`s.
 */

type Entities = Record<string, Entity>;

/** Jumps along `line` between consecutive values in `stops`, keyed `${id}0…`. */
function jumps(
	id: string,
	line: NumberLineEntity,
	stops: number[],
	labels: string[],
	o: { height?: number; dashedFrom?: number } = {}
): Entities {
	const out: Entities = {};
	for (let i = 0; i + 1 < stops.length; i++)
		out[`${id}${i}`] = jump(at(line, stops[i]!), at(line, stops[i + 1]!), line.y, {
			height: o.height ?? 50,
			label: labels[i],
			dashed: o.dashedFrom !== undefined && i >= o.dashedFrom,
			tone: o.dashedFrom !== undefined && i >= o.dashedFrom ? 'muted' : 'result'
		});
	return out;
}

/** The train's track, 0–180 km, with three one-hour jumps. */
function trainTrack(y: number, x = 100, width = 600): Entities {
	const track = numberLine({
		x,
		y,
		width,
		min: 0,
		max: 180,
		step: 20,
		labelEvery: 3,
		labels: { '180': '180 km' }
	});
	return { track, ...jumps('tj', track, [0, 60, 120, 180], ['1 h', '1 h', '1 h']) };
}

/** A 12-hour style clock face with one hand pointing at 12 (up) or 6 (down). */
function clock(cx: number, cy: number, r: number, down: boolean): Entities {
	return {
		face: circle(cx, cy, r, { tone: 'ink' }),
		tick12: segment(cx, cy - r, cx, cy - r + 12, { width: 3 }),
		tick3: segment(cx + r, cy, cx + r - 12, cy, { width: 3 }),
		tick6: segment(cx, cy + r, cx, cy + r - 12, { width: 3 }),
		tick9: segment(cx - r, cy, cx - r + 12, cy, { width: 3 }),
		hand: segment(cx, cy, cx, down ? cy + r - 18 : cy - r + 18, {
			width: 4,
			arrow: 'end',
			tone: down ? 'result' : 'ink'
		})
	};
}

/** Step 6: the 150 km journey beside a clock, before and after the reveal. */
function clockScene(revealed: boolean): Entities {
	const line = numberLine({
		x: 60,
		y: 230,
		width: 375,
		min: 0,
		max: 150,
		step: 10,
		labelEvery: 3,
		labels: { '150': '150 km' }
	});
	return {
		title: text(250, 110, '150 km at 60 km/h', { size: 22 }),
		lineB: line,
		...jumps('bj', line, [0, 60, 120, 150], ['1 h', '1 h', '½ h'], { height: 45 }),
		...clock(620, 190, 90, revealed),
		...(revealed
			? {
					half: text(632, 245, '30 min', { size: 18, tone: 'result', anchor: 'start' }),
					answer: text(620, 330, '2.5 h = 2 h 30 min', { size: 26, tone: 'result' }),
					turns: text(620, 370, '2 full turns + half a turn', { size: 18 })
				}
			: { answer: text(620, 330, '2.5 h = ? h ? min', { size: 26, tone: 'unknown' }) })
	};
}

/** The wrong idea shown faded on a card with a red cross. */
function wrongCard(x: number, y: number, w: number, label: string): Entities {
	return {
		wrongCard: group(x, y, w, 60, { style: 'box', tone: 'muted', dashed: true }),
		wrongText: text(x, y, label, { size: 22, tone: 'muted' }),
		wrongCross: segment(x - w / 2 + 20, y + 22, x + w / 2 - 20, y - 22, {
			tone: 'error',
			width: 3
		})
	};
}

/** A rate card: title, a one-unit block, an arrow and the amount. */
function rateCard(id: string, x: number, title: string, unit: string, amount: string): Entities {
	return {
		[`${id}Box`]: group(x, 210, 230, 170, { style: 'box', tone: 'muted' }),
		[`${id}Title`]: text(x, 160, title, { size: 20 }),
		[`${id}Unit`]: bar(x - 95, 235, 60, 1, { h: 40, shaded: 1, partLabels: [unit] }),
		[`${id}Arrow`]: segment(x - 28, 255, x + 12, 255, { arrow: 'end', width: 2 }),
		[`${id}Amount`]: text(x + 62, 255, amount, { size: 20, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'rates-and-speed',
	title: 'Rates: speed = distance ÷ time',
	summary:
		'A rate is “how much for each one”. Speed is the most famous rate, and the unitary method explains every speed formula.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['proportion-and-unitary-method', 'decimal-operations'],
	metrics: [
		{ key: 'distance', label: 'Distance' },
		{ key: 'time', label: 'Time' },
		{ key: 'speed', label: 'Speed' }
	],
	goals: [
		{ text: 'A rate is an amount for each one unit of something else', step: 2 },
		{ text: 'Speed = distance ÷ time', step: 4 },
		{ text: 'Find distance and time from speed', step: 5 },
		{ text: 'Convert between minutes and hours, and between m/s and km/h', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Train or car: which is faster?',
			body: [
				'A train travels 180 km in 3 hours. A car travels 100 km in 2 hours.',
				'The train went further, but it also had more time. Which one is actually faster?'
			],
			changes: ['+ train track', '+ car track', '+ question'],
			metrics: { distance: '?', time: '?', speed: '?' },
			scene: {
				entities: {
					rail: segment(80, 145, 720, 145, { width: 3 }),
					engine: group(140, 118, 90, 44, { style: 'box', tone: 'blue', filled: true }),
					wagon: group(240, 118, 90, 44, { style: 'box', tone: 'blue', filled: true }),
					trainLabel: text(520, 110, '180 km in 3 hours', { size: 24 }),
					road: segment(80, 265, 720, 265, { width: 3 }),
					car: group(150, 238, 100, 34, { style: 'box', tone: 'accent', filled: true }),
					wheel1: counter(122, 258, { r: 9, tone: 'ink' }),
					wheel2: counter(178, 258, { r: 9, tone: 'ink' }),
					carLabel: text(520, 230, '100 km in 2 hours', { size: 24 }),
					q: text(400, 360, 'Which is faster? ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What a rate is',
			chapter: 'explore',
			title: '“Per” means “for each one”',
			body: [
				'A <b>rate</b> tells you how much of one thing there is <b>for each one</b> of another thing. “₹50 per kg” means ₹50 for each kilogram. “Per” means “for each”.',
				'It is the “value of one” from the unitary method, but now comparing two different kinds of quantity, like money and mass, or distance and time.'
			],
			callout: {
				kind: 'concept',
				text: 'Speed is a rate: the distance travelled for each one unit of time.'
			},
			changes: ['+ three rate cards'],
			metrics: { distance: '?', time: '?', speed: '?' },
			scene: {
				entities: {
					...rateCard('kg', 140, '₹50 per kg', '1 kg', '₹50'),
					...rateCard('min', 400, '40 words per minute', '1 min', '40 words'),
					...rateCard('hr', 660, '60 km per hour', '1 h', '60 km')
				}
			}
		},
		{
			short: 'One hour',
			chapter: 'explore',
			title: 'How far does the train go in 1 hour?',
			body: [
				'The train covers 180 km in 3 hours, at a steady pace. Split the 180 km into 3 equal parts, one for each hour: $180 \\div 3 = 60$.',
				'The train goes <b>60 km in each hour</b>. We write this as 60 km/h, said “60 kilometres per hour”.'
			],
			changes: ['− rate cards', '+ track 0–180 km with 3 jumps'],
			metrics: { distance: '180 km', time: '3 h', speed: '60 km/h' },
			scene: {
				entities: {
					split: bar(100, 100, 600, 3, {
						h: 44,
						shaded: 3,
						tone: 'blue',
						partLabels: ['60 km', '60 km', '60 km'],
						label: '180 km'
					}),
					...trainTrack(300)
				}
			}
		},
		{
			short: 'The formula',
			chapter: 'derive',
			title: 'Speed = distance ÷ time',
			body: [
				'You found the train’s speed by sharing the distance equally among the hours. That is the unitary method: <b>speed = distance ÷ time</b>.',
				'The car: $100 \\div 2 = 50$ km/h. Each hour, the train goes 60 km and the car 50 km. So <b>the train is faster</b>, even though “further” alone can’t tell you that.'
			],
			callout: {
				kind: 'concept',
				text: 'Speed = distance ÷ time. Units: km ÷ h = km/h; m ÷ s = m/s.'
			},
			changes: ['+ car track with 2 jumps', '+ panel'],
			metrics: { distance: '100 km', time: '2 h', speed: '50 km/h' },
			scene: {
				entities: (() => {
					const car = numberLine({
						x: 140,
						y: 235,
						width: 300,
						min: 0,
						max: 100,
						step: 10,
						labelEvery: 5,
						labels: { '100': '100 km' }
					});
					return {
						trainName: text(125, 120, 'train', { size: 18, anchor: 'end' }),
						...trainTrack(120, 140, 540),
						fastBox: group(735, 88, 80, 36, { style: 'box', tone: 'result', filled: true }),
						fastText: text(735, 88, 'faster', { size: 17, tone: 'result' }),
						carName: text(125, 235, 'car', { size: 18, anchor: 'end' }),
						carLine: car,
						...jumps('cj', car, [0, 50, 100], ['1 h', '1 h'], { height: 50 }),
						calc: panel(
							150,
							290,
							500,
							['speed = distance ÷ time', 'train: 180 ÷ 3 = 60 km/h', 'car: 100 ÷ 2 = 50 km/h'],
							{ highlight: 1 }
						)
					};
				})()
			}
		},
		{
			short: 'Rearrange',
			chapter: 'technique',
			title: 'Distance and time from speed',
			body: [
				'If you know the speed, distance is <b>speed × time</b>: at 60 km/h for 4 hours, you make 4 jumps of 60 km = 240 km.',
				'And time is <b>distance ÷ speed</b>: how many 60 km jumps fit in 150 km? Two full jumps (120 km) and half a jump (30 km): 2.5 hours.'
			],
			callout: {
				kind: 'tip',
				text: 'Not sure which to do? Picture the jumps. Multiply to find how far, divide to find how many jumps fit.'
			},
			changes: ['− train and car tracks', '+ two jump lines', '~ panel'],
			metrics: { distance: '150 km', time: '2.5 h', speed: '60 km/h' },
			scene: {
				entities: (() => {
					const a = numberLine({
						x: 120,
						y: 125,
						width: 600,
						min: 0,
						max: 240,
						step: 20,
						labelEvery: 3,
						labels: { '240': '240 km' }
					});
					const b = numberLine({
						x: 120,
						y: 255,
						width: 375,
						min: 0,
						max: 150,
						step: 10,
						labelEvery: 3,
						labels: { '150': '150 km' }
					});
					return {
						titleA: text(420, 45, '60 km/h for 4 h = 240 km', { size: 20 }),
						lineA: a,
						...jumps('aj', a, [0, 60, 120, 180, 240], ['1 h', '1 h', '1 h', '1 h'], {
							height: 45
						}),
						lineB: b,
						...jumps('bj', b, [0, 60, 120, 150], ['1 h', '1 h', '½ h'], { height: 45 }),
						calc: panel(
							120,
							310,
							560,
							[
								'distance = speed × time = 60 × 4 = 240 km',
								'time = distance ÷ speed = 150 ÷ 60 = 2.5 h'
							],
							{ highlight: 1 }
						)
					};
				})()
			}
		},
		{
			short: 'Hours and minutes',
			chapter: 'predict',
			title: 'What is 2.5 hours?',
			body: ['The journey takes 2.5 hours. How long is that in hours and minutes?'],
			callout: {
				kind: 'warn',
				text: 'Minutes are not hundredths of an hour: an hour has 60 minutes, not 100. 0.5 h = 30 min, 0.25 h = 15 min, 0.1 h = 6 min.'
			},
			changes: ['+ clock'],
			metrics: { distance: '150 km', time: '2.5 h', speed: '60 km/h' },
			predict: {
				question: '2.5 hours = ?',
				choices: [
					{ text: '2 h 30 min', correct: true },
					{
						text: '2 h 50 min',
						hint: '0.5 means half. Half of an hour is not 50 minutes: an hour has 60 minutes.'
					},
					{ text: '2 h 5 min', hint: '0.5 h is half an hour. How many minutes is half of 60?' }
				]
			},
			scene: { entities: clockScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: clockScene(true) } } : {})
		},
		{
			short: 'Minutes into hours',
			chapter: 'technique',
			title: 'A cyclist: 12 km in 45 minutes',
			body: [
				'A cyclist rides 12 km in 45 minutes. What is her speed in km/h? 45 minutes is $\\frac{45}{60} = \\frac{3}{4}$ of an hour, or 0.75 h. So the speed is $12 \\div 0.75 = 16$ km/h.',
				'Check with the unitary method: 45 minutes is 3 lots of 15 minutes, so she rides 4 km every 15 minutes. An hour has 4 lots of 15 minutes: $4 \\times 4 =$ <b>16 km/h</b>. ✓'
			],
			changes: ['− clock', '+ cyclist line with 15-minute jumps', '~ panel'],
			metrics: { distance: '12 km', time: '0.75 h', speed: '16 km/h' },
			scene: {
				entities: (() => {
					const line = numberLine({
						x: 100,
						y: 150,
						width: 600,
						min: 0,
						max: 16,
						step: 4,
						labels: { '16': '16 km' }
					});
					return {
						cycle: line,
						...jumps('cyj', line, [0, 4, 8, 12, 16], Array<string>(4).fill('15 min'), {
							height: 60,
							dashedFrom: 3
						}),
						calc: panel(
							130,
							230,
							540,
							[
								'45 min = $\\frac{45}{60}$ h = 0.75 h',
								'12 ÷ 0.75 = 16 km/h',
								'4 km per 15 min → 16 km per 60 min'
							],
							{ lineH: 44, highlight: 1 }
						)
					};
				})()
			}
		},
		{
			short: 'Metres per second',
			chapter: 'technique',
			title: 'From m/s to km/h',
			body: [
				'A sprinter runs 100 m in 10 seconds: $100 \\div 10 = 10$ metres per second (m/s). How fast is that in km/h?',
				'In one hour there are $60 \\times 60 = 3600$ seconds, so she would cover $10 \\times 3600 = 36{,}000$ m, which is 36 km (1 km = 1000 m). So <b>10 m/s = 36 km/h</b>. Every m/s is 3.6 km/h.'
			],
			changes: ['− cyclist line', '+ sprinter track', '~ panel'],
			metrics: { distance: '100 m', time: '10 s', speed: '10 m/s' },
			scene: {
				entities: {
					sprint: numberLine({
						x: 100,
						y: 90,
						width: 400,
						min: 0,
						max: 100,
						step: 10,
						labelEvery: 5,
						labels: { '100': '100 m' }
					}),
					runner: counter(500, 58, { r: 14, tone: 'accent' }),
					timer: circle(630, 90, 42, { tone: 'accent' }),
					timerText: text(630, 90, '10 s', { size: 22 }),
					rate: text(300, 160, '100 ÷ 10 = 10 m/s', { size: 24, tone: 'result' }),
					calc: panel(
						110,
						200,
						440,
						[
							'1 hour = 60 × 60 = 3600 s',
							'in 1 hour: 10 × 3600 = 36,000 m',
							'36,000 m = 36 km',
							'10 m/s = 36 km/h'
						],
						{ highlight: 3 }
					),
					note: text(670, 280, '× 3.6', { size: 34, tone: 'accent' }),
					noteLabel: text(670, 325, 'm/s → km/h', { size: 18 })
				}
			}
		},
		{
			short: 'Average speed',
			chapter: 'insight',
			title: 'Two parts of a journey',
			body: [
				'A bus goes 60 km at 60 km/h, then another 60 km at 30 km/h. What is its average speed for the whole trip? Not 45 km/h.',
				'The first part takes 1 hour; the slow part takes 2 hours. In total, 120 km in 3 hours: <b>40 km/h</b>. The bus spends longer at the slow speed, so the average is pulled down.'
			],
			callout: {
				kind: 'tip',
				text: 'Average speed = total distance ÷ total time. Never average the speeds.'
			},
			changes: ['− sprinter', '+ two-part journey', '+ wrong card'],
			metrics: { distance: '120 km', time: '3 h', speed: '40 km/h' },
			scene: {
				entities: (() => {
					const line = numberLine({
						x: 100,
						y: 170,
						width: 600,
						min: 0,
						max: 120,
						step: 10,
						labelEvery: 3,
						labels: { '120': '120 km' }
					});
					return {
						trip: line,
						fast: jump(100, 400, 170, { height: 70, label: '1 h' }),
						...jumps('sj', line, [60, 90, 120], ['1 h', '1 h'], { height: 45 }),
						part1: text(250, 70, '60 km at 60 km/h = 1 h', { size: 18 }),
						part2: text(550, 70, '60 km at 30 km/h = 2 h', { size: 18 }),
						calc: panel(
							50,
							240,
							380,
							['total distance 120 km', 'total time 3 h', 'average speed = 120 ÷ 3 = 40 km/h'],
							{ highlight: 2 }
						),
						...wrongCard(610, 300, 310, '(60 + 30) ÷ 2 = 45 km/h?')
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A rate is an amount for each one unit of something else.</li><li>Speed = distance ÷ time. Distance = speed × time. Time = distance ÷ speed.</li><li>Convert minutes to hours by dividing by 60: 45 min = 0.75 h.</li><li>0.5 h is 30 minutes, not 50.</li><li>1 m/s = 3.6 km/h.</li><li>Average speed = total distance ÷ total time.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: steepness (slope) as another rate: how far up for each step across.'
			},
			metrics: { distance: '180 km', time: '3 h', speed: '60 km/h' },
			scene: {
				entities: {
					...trainTrack(140),
					calc: panel(
						150,
						230,
						500,
						['speed = distance ÷ time', 'distance = speed × time', 'time = distance ÷ speed'],
						{ size: 20, lineH: 40 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A bus travels 150 km in 2.5 hours. What is its average speed?',
			answer: 60,
			unit: 'km/h',
			explain: 'Speed = distance ÷ time = $150 \\div 2.5 = 60$ km/h.'
		},
		{
			kind: 'number',
			question: 'Convert 20 m/s to km/h.',
			answer: 72,
			unit: 'km/h',
			explain: '1 m/s = 3.6 km/h, so $20 \\times 3.6 = 72$ km/h.'
		},
		{
			kind: 'choice',
			question: 'A car goes 30 km in 20 minutes. What is its speed?',
			choices: [{ text: '1.5 km/h' }, { text: '60 km/h' }, { text: '90 km/h', correct: true }],
			explain:
				'20 minutes is $\\frac{1}{3}$ hour, so speed = $30 \\div \\frac{1}{3} = 90$ km/h. Dividing by 20 uses minutes, not hours.'
		}
	]
};

export default lesson;
