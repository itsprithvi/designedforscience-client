import type { Entity } from '@dfs/engine';
import { bar, circle, counter, grid, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/run-chase.md
 * Target 160, score 44 after 5.3 overs (33 balls) of 20: 116 runs from 87
 * balls = "14.3" overs = 14.5 overs → 8 runs per over.
 * Ball chart: 6 rows × 20 columns of dots (one column per over), cell 26.
 */

type Entities = Record<string, Entity>;

const NEED = 116;
const GX = 140;
const GY = 240;
const CELL = 26;

const oversText = (balls: number) =>
	balls % 6 === 0 ? String(balls / 6) : `${Math.floor(balls / 6)}.${balls % 6}`;
const fmt = (v: number, dp: number) => {
	const s = v.toFixed(dp);
	return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
};

function scoreboard(extra = false): Entities {
	const rows = [
		['TARGET', '160'],
		['SCORE', '44 for 1'],
		['OVERS', '5.3 of 20']
	];
	if (extra) rows.push(['NEED', '8 per over']);
	return {
		board: table(30, 30, rows, {
			colW: [120, 160],
			rowH: 40,
			header: false,
			size: 18,
			highlightRow: extra ? 3 : undefined
		})
	};
}

/** Top view of the ground: outfield, inner ring, pitch, stumps, fielders and batters. */
function ground(): Entities {
	const cx = 630;
	const cy = 125;
	const out: Entities = {
		field: circle(cx, cy, 95, { tone: 'teal', filled: true }),
		ring: circle(cx, cy, 55, { tone: 'teal', dashed: true }),
		pitch: rect(cx - 8, cy - 24, 16, 48, { tone: 'given', fill: 0.6, width: 1 }),
		stA: segment(cx - 5, cy - 22, cx + 5, cy - 22, { tone: 'ink', width: 3 }),
		stB: segment(cx - 5, cy + 22, cx + 5, cy + 22, { tone: 'ink', width: 3 }),
		bat1: counter(cx + 10, cy - 16, { r: 6, tone: 'given' }),
		bat2: counter(cx - 10, cy + 16, { r: 6, tone: 'given' })
	};
	const spots: [number, number][] = [
		[-70, -40],
		[-40, -75],
		[30, -70],
		[75, -30],
		[80, 30],
		[45, 70],
		[-20, 78],
		[-72, 45],
		[-35, 10],
		[0, 40]
	];
	spots.forEach(([dx, dy], i) => {
		out[`f${i}`] = counter(cx + dx, cy + dy, { r: 6, tone: 'blue' });
	});
	return out;
}

/** The ball chart with the first `bowled` balls grey. */
function chart(bowled: number): Entities {
	const full = Math.floor(bowled / 6);
	const rem = bowled % 6;
	const regions = [];
	if (full > 0) regions.push({ r0: 0, c0: 0, r1: 6, c1: full, tone: 'muted' as const });
	if (rem > 0) regions.push({ r0: 0, c0: full, r1: rem, c1: full + 1, tone: 'muted' as const });
	return {
		balls: grid(GX, GY, 6, 20, {
			cell: CELL,
			dots: true,
			tone: 'given',
			regions,
			highlightCol: rem > 0 ? full : undefined
		}),
		o1: text(GX + CELL / 2, GY + 6 * CELL + 18, 'over 1', { size: 14, tone: 'muted', bold: false }),
		o6: text(GX + 5.5 * CELL, GY + 6 * CELL + 18, 'over 6', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		o20: text(GX + 19.5 * CELL, GY + 6 * CELL + 18, 'over 20', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		six: text(GX - 12, GY + 3 * CELL, '6 balls', {
			size: 14,
			tone: 'muted',
			anchor: 'end',
			bold: false
		})
	};
}

const ASK = 'required rate = ? runs per over';

function predictScene(revealed: boolean): Entities {
	return {
		...scoreboard(),
		...chart(33),
		q: revealed
			? text(590, 90, '$116 \\div 14.5 = 8$ runs per over', { size: 24, tone: 'result' })
			: text(590, 90, '116 ÷ ? = ? runs per over', { size: 24, tone: 'unknown' })
	};
}

function sliderScene(left: number): Entities {
	const overs = left / 6;
	const unit = left === 6 ? 'over' : 'overs';
	return {
		...chart(120 - left),
		calc: panel(
			30,
			30,
			420,
			[
				`scoreboard: "${oversText(left)}" ${unit}`,
				`$${left} \\div 6 = ${fmt(overs, 2)}$ ${unit}`,
				`$116 \\div ${fmt(overs, 2)} = ${fmt(NEED / overs, 2)}$ runs per over`
			],
			{ highlight: 2 }
		)
	};
}

function sliderMetrics(left: number) {
	return {
		need: NEED,
		balls: left,
		overs: oversText(left),
		rate: fmt(NEED / (left / 6), 2)
	};
}

const caseStudy: CaseStudyInput = {
	category: 'sport',
	uses: ['rates-and-speed', 'fractions-as-parts', 'decimal-operations'],
	lesson: {
		id: 'run-chase',
		title: 'The required run rate',
		summary:
			'116 runs to win from "14.3 overs". Find the runs needed per over, and the trap hiding in that dot.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'need', label: 'Runs needed' },
			{ key: 'balls', label: 'Balls left' },
			{ key: 'overs', label: 'Overs left' },
			{ key: 'rate', label: 'Required rate' }
		],
		steps: [
			{
				short: 'The chase',
				chapter: 'problem',
				title: 'How many runs each over?',
				body: [
					'In a T20 match, each team bats for at most 20 overs. An <b>over</b> is 6 balls bowled by one bowler. The team batting second needs 160 runs to win.',
					'The scoreboard says they have 44 runs after 5.3 overs. How many runs must they score in each over from now on? This is the <b>required run rate</b>.'
				],
				changes: ['+ scoreboard', '+ ground', '+ "required rate = ?"'],
				metrics: { need: '?', balls: '?', overs: '?', rate: '?' },
				scene: {
					entities: {
						...scoreboard(),
						...ground(),
						q: text(400, 330, ASK, { size: 28, tone: 'unknown' })
					}
				}
			},
			{
				short: '5.3 overs',
				chapter: 'explore',
				title: 'What "5.3 overs" means',
				body: [
					'Each column here is one over of 6 balls. The grey balls have been bowled.',
					'"5.3 overs" means <b>5 overs and 3 balls</b>: $5 \\times 6 + 3 = 33$ balls. It does not mean 5 and three tenths.'
				],
				callout: {
					kind: 'concept',
					text: 'On a cricket scoreboard, the number after the dot counts balls, from 0 to 5. After 5.5 overs comes 6 overs.'
				},
				changes: ['+ ball chart', '+ 33 balls in grey'],
				metrics: { need: '?', balls: '?', overs: '?', rate: '?' },
				scene: {
					entities: {
						...scoreboard(),
						...ground(),
						...chart(33),
						q: text(30, 200, ASK, { size: 20, tone: 'unknown', anchor: 'start' })
					}
				}
			},
			{
				short: 'What is left',
				chapter: 'derive',
				title: 'Runs and balls still to come',
				body: [
					'Runs needed: $160 - 44 = 116$. A full innings has $20 \\times 6 = 120$ balls, so $120 - 33 = 87$ balls are left.',
					'87 balls is 14 full overs (84 balls) and 3 more. The scoreboard writes this as <b>"14.3 overs"</b>.'
				],
				changes: ['− ground', '+ panel'],
				metrics: { need: 116, balls: 87, overs: '14.3', rate: '?' },
				scene: {
					entities: {
						...scoreboard(),
						...chart(33),
						q: text(30, 200, ASK, { size: 20, tone: 'unknown', anchor: 'start' }),
						calc: panel(440, 20, 340, [
							'$160 - 44 = 116$ runs',
							'$20 \\times 6 = 120$ balls',
							'$120 - 33 = 87$ balls',
							'$87 = 14 \\times 6 + 3$',
							'→ "14.3" overs'
						])
					}
				}
			},
			{
				short: 'Divide by what?',
				chapter: 'predict',
				title: 'Which division gives the rate?',
				body: [
					'The required rate is runs needed ÷ overs left. The team needs 116 runs from "14.3 overs".'
				],
				revealBody: [
					'3 balls is half of an over, so 14.3 overs is really <b>14.5 overs</b>. $116 \\div 14.5 = 8$ runs per over.'
				],
				changes: ['− panel', '+ "116 ÷ ?"', '~ after the reveal: 116 ÷ 14.5 = 8'],
				metrics: { need: 116, balls: 87, overs: '14.3', rate: '?' },
				predict: {
					question: 'Which division gives the runs needed per over?',
					choices: [
						{
							text: '116 ÷ 14.3 ≈ 8.11',
							hint: 'Here 14.3 means 14 overs and 3 balls. Is 3 balls really 0.3 of an over?'
						},
						{ text: '116 ÷ 87 ≈ 1.33', hint: 'That is runs per ball. An over is 6 balls.' },
						{ text: '116 ÷ 14.5 = 8', correct: true }
					]
				},
				scene: { entities: predictScene(false) },
				live: ({ revealed }) => ({
					scene: { entities: predictScene(Boolean(revealed)) },
					metrics: { need: 116, balls: 87, overs: '14.3', rate: revealed ? 8 : '?' }
				})
			},
			{
				short: 'Half an over',
				chapter: 'derive',
				title: '3 balls is half an over',
				body: [
					'An over has 6 balls, so 3 balls is $\\frac{3}{6} = \\frac{1}{2}$ of an over, which is 0.5.',
					'So the team has <b>14.5 overs</b> left, and $116 \\div 14.5 = 8$ runs per over. Check with balls: 116 runs from 87 balls is $116 \\div 87 \\times 6 = 8$ runs per 6 balls.'
				],
				callout: {
					kind: 'warn',
					text: 'The dot in "14.3 overs" is not a decimal point. 14.3 overs is $14\\frac{1}{2}$ overs, and dividing by 14.3 gives about 8.11, a wrong rate.'
				},
				changes: ['− ball chart', '+ one over as a bar, 3 of 6 parts shaded', '+ panel'],
				metrics: { need: 116, balls: 87, overs: '14.3', rate: 8 },
				scene: {
					entities: {
						...scoreboard(),
						q: text(590, 90, '$116 \\div 14.5 = 8$ runs per over', { size: 24, tone: 'result' }),
						over: bar(60, 250, 360, 6, {
							h: 56,
							shaded: 3,
							tone: 'given',
							label: '1 over = 6 balls',
							below: '3 balls = $\\frac{3}{6} = \\frac{1}{2}$ over'
						}),
						calc: panel(450, 170, 330, [
							'3 balls = $\\frac{3}{6}$ = 0.5 over',
							'14.3 overs = 14.5 overs',
							'$116 \\div 14.5 = 8$',
							'check: $116 \\div 87 \\times 6 = 8$'
						])
					}
				}
			},
			{
				short: 'Fewer balls',
				chapter: 'explore',
				title: 'Watch the rate climb',
				body: [
					'Drag the slider to change how many balls are left. The team still needs 116 runs.',
					'With fewer balls, the rate climbs fast. With 3 overs (18 balls) left, it would be about 38.7 runs an over: more than six sixes in every over!'
				],
				callout: {
					kind: 'tip',
					text: 'To turn balls into overs, divide by 6: 1 ball ≈ 0.17, 2 ≈ 0.33, 3 = 0.5, 4 ≈ 0.67 and 5 ≈ 0.83 of an over.'
				},
				changes: ['+ ball chart', '+ slider for balls left', '+ panel that updates'],
				interact: {
					kind: 'slider',
					controls: [{ key: 'left', label: 'Balls left', min: 6, max: 120, step: 1, value: 87 }]
				},
				scene: { entities: sliderScene(87) },
				metrics: sliderMetrics(87),
				live: (vars) => ({
					scene: { entities: sliderScene(Number(vars.left)) },
					metrics: sliderMetrics(Number(vars.left))
				})
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Required run rate = runs needed ÷ overs left, a rate just like speed.</li><li>An over is 6 balls, so "14.3 overs" means $14\\frac{3}{6} = 14.5$ overs, not 14.3.</li><li>116 runs from 14.5 overs is 8 runs per over.</li></ul>',
					'<b>Maths used:</b> rates (an amount per over, like distance per hour), fractions of a whole (3 balls is $\\frac{3}{6}$ of an over) and dividing decimals.'
				],
				changes: ['− ball chart', '+ ground', '+ scoreboard row "8 per over"'],
				metrics: { need: 116, balls: 87, overs: '14.3', rate: 8 },
				scene: {
					entities: {
						...scoreboard(true),
						...ground(),
						rule: text(400, 320, '$116 \\div 14.5 = 8$ runs per over', { size: 28, tone: 'result' })
					}
				}
			}
		]
	}
};

export default caseStudy;
