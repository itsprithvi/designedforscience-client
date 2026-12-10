import type { Entity, Tone } from '@dfs/engine';
import { card, counter, grid, group, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the Monty Hall problem.
 * The three doors keep the ids d0…d2 through the first two steps; the 150
 * simulated games are counters g0…g149 that only change colour when the
 * learner switches strategy. Everything random comes from one seeded
 * generator, so the games are the same on every load.
 */

type Entities = Record<string, Entity>;

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const rng = mulberry32(19900909);
const N_GAMES = 150;
/** For each game: the car's door and the player's first pick (0, 1 or 2). */
const GAMES = Array.from({ length: N_GAMES }, () => ({
	car: Math.floor(rng() * 3),
	pick: Math.floor(rng() * 3)
}));
const STICK_WINS = GAMES.filter((g) => g.car === g.pick).length;
const SWITCH_WINS = N_GAMES - STICK_WINS;
const pctOf = (k: number) => `${Math.round((100 * k) / N_GAMES)}%`;

const DOOR_X = [200, 400, 600];

/** The three big doors; `open` lists doors turned over to show what is behind. */
function doors(open: number[], o: { pick?: boolean; car?: number } = {}): Entities {
	const car = o.car ?? 1;
	const out: Entities = {};
	DOOR_X.forEach((x, i) => {
		const isOpen = open.includes(i);
		out[`d${i}`] = card(x, 200, `door ${i + 1}`, {
			w: 130,
			h: 180,
			size: 22,
			tone: o.pick && i === 0 ? 'blue' : 'muted',
			flip: isOpen ? 1 : 0,
			back: i === car ? 'car' : 'goat',
			backTone: i === car ? 'result' : 'muted'
		});
	});
	if (o.pick !== false) out.pickL = text(200, 85, 'your pick', { size: 18, tone: 'blue' });
	return out;
}

/** A label tag showing the popular belief, never stated as fact. */
const myth = (x: number, y: number, w: number, label: string): Entities => ({
	mythTag: text(x - w / 2 + 8, y - 38, 'common idea', {
		size: 14,
		tone: 'unknown',
		anchor: 'start'
	}),
	myth: card(x, y, label, { w, h: 50, size: 17, tone: 'unknown' })
});

/** Step 3: the three equally likely places for the car (you always pick door 1). */
function worlds(): Entities {
	const out: Entities = {
		hDoors: text(230, 50, 'car behind door …', { size: 16, tone: 'muted' }),
		hStick: text(500, 50, 'stick', { size: 18, tone: 'blue' }),
		hSwitch: text(670, 50, 'switch', { size: 18, tone: 'accent' })
	};
	// Which door the host opens in each world (in world 0 he could open either; we show door 2).
	const opened = [1, 2, 1];
	for (let w = 0; w < 3; w++) {
		const y = 120 + w * 105;
		out[`wp${w}`] = text(50, y, '1/3', { size: 20, tone: 'ink' });
		for (let i = 0; i < 3; i++) {
			const isCar = i === w;
			out[`w${w}d${i}`] = card(140 + i * 90, y, isCar ? 'car' : 'goat', {
				w: 76,
				h: 70,
				size: 17,
				tone: i === 0 ? 'blue' : isCar ? 'result' : 'muted',
				alpha: opened[w] === i ? 0.35 : 1
			});
		}
		const stickWins = w === 0;
		out[`ws${w}`] = card(500, y, stickWins ? 'car ✓' : 'goat', {
			w: 110,
			h: 50,
			size: 17,
			tone: stickWins ? 'result' : 'muted'
		});
		out[`ww${w}`] = card(670, y, stickWins ? 'goat' : 'car ✓', {
			w: 110,
			h: 50,
			size: 17,
			tone: stickWins ? 'muted' : 'result'
		});
	}
	out.sum = text(400, 412, 'stick wins in 1 world of 3 · switch wins in 2', {
		size: 18,
		tone: 'result'
	});
	return out;
}

/** Step 4: 150 games, coloured by whether the chosen strategy won the car. */
function games(mode: 'stick' | 'switch'): Entities {
	const out: Entities = {};
	GAMES.forEach((g, i) => {
		const won = mode === 'stick' ? g.car === g.pick : g.car !== g.pick;
		out[`g${i}`] = counter(70 + (i % 15) * 24, 80 + Math.floor(i / 15) * 26, {
			r: 9,
			tone: won ? 'result' : 'muted'
		});
	});
	const wins = mode === 'stick' ? STICK_WINS : SWITCH_WINS;
	out.lgWin = counter(70, 370, { r: 9, tone: 'result' });
	out.lgWinL = text(86, 370, 'won the car', { size: 15, anchor: 'start', bold: false });
	out.lgLose = counter(230, 370, { r: 9, tone: 'muted' });
	out.lgLoseL = text(246, 370, 'won a goat', { size: 15, anchor: 'start', bold: false });
	out.mode = text(610, 120, mode === 'stick' ? 'always stick' : 'always switch', {
		size: 24,
		tone: mode === 'stick' ? 'blue' : 'accent'
	});
	out.score = text(610, 180, `${wins} cars in ${N_GAMES} games`, { size: 20, tone: 'ink' });
	out.share = text(610, 230, `= ${pctOf(wins)}`, { size: 30, tone: 'result' });
	out.aim = text(610, 290, mode === 'stick' ? 'expected: 1/3 ≈ 33%' : 'expected: 2/3 ≈ 67%', {
		size: 17,
		tone: 'muted'
	});
	return out;
}

/** Step 5: 100 doors; you pick door 1, the host opens 98 goats and leaves door 58 shut. */
function hundred(): Entities {
	return {
		doors100: grid(50, 70, 10, 10, {
			cell: 30,
			tone: 'muted',
			shaded: Array.from({ length: 100 }, (_, i) => i).filter((i) => i !== 0 && i !== 57),
			regions: [
				{ r0: 0, r1: 1, c0: 0, c1: 1, tone: 'blue' },
				{ r0: 5, r1: 6, c0: 7, c1: 8, tone: 'result' }
			]
		}),
		h1: text(400, 95, 'your pick', { size: 18, tone: 'blue', anchor: 'start' }),
		h1b: text(400, 125, 'right 1 time in 100', { size: 18, tone: 'blue', anchor: 'start' }),
		h2: text(400, 190, 'the host opens 98 goats', { size: 18, tone: 'muted', anchor: 'start' }),
		h2b: text(400, 220, '(he knows where the car is)', {
			size: 16,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		h3: text(400, 285, 'the one door he leaves shut', {
			size: 18,
			tone: 'result',
			anchor: 'start'
		}),
		h3b: text(400, 315, 'hides the car 99 times in 100', {
			size: 18,
			tone: 'result',
			anchor: 'start'
		})
	};
}

/** Step 6: the letters Marilyn vos Savant received in 1990. */
function letters(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++)
		out[`letter${i}`] = card(150 + i * 22, 130 + i * 30, '"You are wrong!"', {
			w: 210,
			h: 70,
			size: 17,
			tone: 'error',
			turn: -8 + i * 3,
			origin: [150 + i * 22, 130 + i * 30]
		});
	out.lettersL = text(205, 395, 'about 10,000 letters', { size: 18, tone: 'error' });
	out.column = card(570, 130, 'Parade, 1990: "Yes, you should switch."', {
		w: 330,
		h: 70,
		size: 17,
		tone: 'blue'
	});
	out.sims = card(570, 270, 'computer simulations: switching wins 2/3', {
		w: 330,
		h: 70,
		size: 17,
		tone: 'result'
	});
	out.arrow = segment(570, 172, 570, 228, { tone: 'muted', width: 2.5, arrow: 'end' });
	return out;
}

/** Step 7: the same doors under two different hosts. */
function twoHosts(): Entities {
	const side = (id: string, cx: number, label: string, result: string, tone: Tone): Entities => {
		const out: Entities = {
			[`${id}Box`]: group(cx, 215, 340, 330, {
				style: 'box',
				tone,
				label,
				labelPos: 'top'
			})
		};
		[0, 1, 2].forEach((i) => {
			out[`${id}D${i}`] = card(cx - 100 + i * 100, 190, i === 2 ? 'goat' : `door ${i + 1}`, {
				w: 80,
				h: 110,
				size: 17,
				tone: i === 0 ? 'blue' : 'muted',
				alpha: i === 2 ? 0.45 : 1
			});
		});
		out[`${id}R`] = text(cx, 310, result, { size: 20, tone });
		return out;
	};
	return {
		...side('know', 205, 'host knows, always shows a goat', 'switching wins 2/3', 'result'),
		...side('luck', 595, 'host opens at random: a goat by luck', 'switching wins 1/2', 'accent')
	};
}

/** Recap picture: 1/3 stays on your door, 2/3 moves to the other closed door. */
function shares(): Entities {
	return {
		...doors([2]),
		s0: text(200, 325, '1/3', { size: 30, tone: 'blue' }),
		s1: text(400, 325, '2/3', { size: 30, tone: 'result' }),
		s2: text(600, 325, '0', { size: 30, tone: 'muted' })
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['probability-basics', 'probability-trees', 'conditional-probability-and-bayes'],
	lesson: {
		id: 'monty-hall',
		title: 'The Monty Hall problem: why you should switch',
		summary:
			'Two doors left, one car: surely it is 50/50? No. Switching wins 2 times in 3, and you can count why.',
		level: 'advanced',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'State the Monty Hall result: switching wins 2/3 of the time.', step: 2 },
			{ text: 'Count the three equally likely cases to see why.', step: 3 },
			{ text: "Explain how the host's knowledge changes the chances.", step: 7 }
		],
		metrics: [
			{ key: 'stick', label: 'Stick wins' },
			{ key: 'switch', label: 'Switch wins' }
		],
		steps: [
			{
				short: 'Two doors left',
				chapter: 'problem',
				title: 'A car behind one of three doors',
				body: [
					'On a TV game show, a car is behind one of three doors and a goat is behind each of the other two. You pick door 1. The host, who knows where the car is, opens door 3: a goat.',
					"He offers you a swap to door 2. Most people say: <b>two doors left, so it is 50/50 and switching does not matter</b>. This puzzle is named after Monty Hall, the host of the show <i>Let's Make a Deal</i>."
				],
				changes: ['+ three doors', '+ door 3 opened', '+ the common idea'],
				metrics: { stick: '?', switch: '?' },
				scene: {
					entities: {
						...doors([2], { pick: true }),
						hostL: text(600, 85, 'host opens', { size: 18, tone: 'muted' }),
						...myth(400, 375, 460, '50/50: switching makes no difference')
					}
				}
			},
			{
				short: 'Switch wins 2/3',
				chapter: 'insight',
				title: 'Switching wins 2 times in 3',
				body: [
					"<b>If you switch, you win the car 2 times in 3; if you stick, only 1 time in 3.</b> The host's choice is not random: he must avoid the car, and that gives you information.",
					'Your first pick had a 1 in 3 chance. The other two doors together had 2 in 3. The host shows you which of those two is empty, so their whole 2/3 now sits on the one he left shut.'
				],
				callout: {
					kind: 'insight',
					text: 'This holds under the usual rules: the host knows where the car is, always opens a different door with a goat (choosing at random when both other doors hide goats), and always offers the swap.'
				},
				changes: ['~ doors 2 and 3 grouped', '+ 1/3 and 2/3'],
				metrics: { stick: '1/3', switch: '2/3' },
				scene: {
					entities: {
						...doors([2], { pick: true }),
						pair: group(500, 200, 360, 230, {
							style: 'box',
							tone: 'result',
							dashed: true,
							label: 'the other two: 2/3 together',
							labelPos: 'top'
						}),
						s0: text(200, 325, '1/3', { size: 30, tone: 'blue' }),
						s1: text(400, 360, '2/3', { size: 30, tone: 'result' }),
						s2: text(600, 360, '0', { size: 30, tone: 'muted' })
					}
				}
			},
			{
				short: 'Three worlds',
				chapter: 'derive',
				title: 'Count the three possibilities',
				body: [
					'You pick door 1. The car is behind door 1, 2 or 3, each with chance 1/3. Faded doors are the ones the host opens.',
					'If the car is behind door 1, sticking wins. If it is behind door 2 or 3, the host must open the other goat door, and <b>switching wins</b>. That is 2 worlds out of 3.'
				],
				callout: {
					kind: 'tip',
					text: 'In the first world the host can open either goat door. Either way you win by sticking and lose by switching, so the count does not change.'
				},
				changes: ['− big doors', '+ the three equally likely worlds', '+ stick and switch results'],
				metrics: { stick: '1/3', switch: '2/3' },
				scene: { entities: worlds() }
			},
			{
				short: 'Play 150 games',
				chapter: 'explore',
				title: 'Play it many times',
				body: [
					'Each dot is one game, with the car placed at random and a random first pick. Toggle between always sticking and always switching.',
					`The games are the same; only your strategy changes. Every game that sticking wins, switching loses, and the other way round. Here sticking wins ${STICK_WINS} cars and switching wins ${SWITCH_WINS}: close to 1/3 and 2/3, as luck allows.`
				],
				changes: ['− worlds', '+ 150 simulated games', '+ strategy toggle'],
				metrics: { stick: pctOf(STICK_WINS), switch: pctOf(SWITCH_WINS) },
				interact: {
					kind: 'toggle',
					key: 'mode',
					label: 'Strategy',
					value: 'stick',
					options: [
						{ value: 'stick', label: 'Always stick' },
						{ value: 'switch', label: 'Always switch' }
					]
				},
				scene: { entities: games('stick') },
				live: (vars) => ({
					scene: { entities: games(String(vars.mode) === 'switch' ? 'switch' : 'stick') }
				})
			},
			{
				short: '100 doors',
				chapter: 'explore',
				title: 'Make it 100 doors',
				body: [
					'Still unsure? Try 100 doors. You pick one: a 1 in 100 chance. The host, who knows where the car is, opens 98 others, all goats, and leaves one shut.',
					'Would you stick with your first random guess, or take the one door he carefully avoided? <b>Switching wins 99 times in 100.</b> Three doors work the same way, only less dramatically.'
				],
				changes: ['− games', '+ 100 doors', '+ 98 opened by the host'],
				metrics: { stick: '1/100', switch: '99/100' },
				scene: { entities: hundred() }
			},
			{
				short: 'The famous row',
				chapter: 'insight',
				title: 'Where you meet it: a famous argument',
				body: [
					'In 1990 the columnist Marilyn vos Savant answered this puzzle in <i>Parade</i> magazine: switch. About 10,000 readers wrote in, nearly 1,000 of them with PhDs, and most said she was wrong.',
					'She was right. Computer simulations, and classrooms that play the game hundreds of times, keep finding that <b>switching wins about 2/3 of the time</b>.'
				],
				changes: ['− 100 doors', '+ the letters', '+ the simulations'],
				metrics: { stick: '1/3', switch: '2/3' },
				scene: { entities: letters() }
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'The answer depends on the host. If he opened a door <b>at random</b> and it happened to show a goat, he would give you no information about the other doors, and then it really would be 50/50.',
					'And 2/3 is not a sure thing: switching still loses 1 game in 3.'
				],
				callout: {
					kind: 'warn',
					text: '"Two doors left, so 50/50" is wrong here. Two options are only equally likely when nothing favours either one, and the host\'s forced choice favours the door he left shut.'
				},
				changes: ['− letters', '+ two kinds of host'],
				metrics: { stick: '1/3', switch: '2/3' },
				scene: { entities: twoHosts() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Your first pick wins 1 time in 3, and opening a goat door cannot change that.</li><li>The host knows where the car is, so the 2/3 of the other doors moves onto the one he leaves shut.</li><li>Switching wins 2 times in 3; with 100 doors, 99 in 100.</li><li>If the host opened a door at random, it would be 50/50: the rules matter.</li></ul>'
				],
				changes: ['− hosts', '+ doors with their chances'],
				metrics: { stick: '1/3', switch: '2/3' },
				scene: { entities: shares() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'You pick door 1. The host, who knows where the car is, opens door 3: a goat. What is the chance the car is behind door 1?',
				choices: [{ text: '1/2' }, { text: '1/3', correct: true }, { text: '2/3' }],
				explain:
					'The host can always show a goat, so opening one tells you nothing new about your own door: it keeps its 1/3.'
			},
			{
				kind: 'choice',
				question:
					'With 100 doors, you pick one and the host (who knows) opens 98 goat doors. How often does switching win?',
				choices: [
					{ text: '1 time in 2' },
					{ text: '2 times in 3' },
					{ text: '1 time in 100' },
					{ text: '99 times in 100', correct: true }
				],
				explain:
					'Your pick is right only 1 time in 100; in the other 99 the car is behind the one door the host had to leave shut.'
			},
			{
				kind: 'choice',
				question:
					'A host who does not know where the car is opens a door at random, and it happens to be a goat. Should you switch?',
				choices: [
					{ text: 'It makes no difference: 1/2 each', correct: true },
					{ text: 'Yes: switching wins 2/3' },
					{ text: 'No: sticking wins 2/3' }
				],
				explain:
					'A random door that happens to show a goat gives no information that favours the other closed door, so both closed doors are now equally likely.'
			}
		]
	}
};

export default idea;
