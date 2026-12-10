import type { Entity } from '@dfs/engine';
import { burner, glass, molecule, moleculeAtom } from '@dfs/kit-chem-2d';
import { circle, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/07-simple-molecules.md
 * Water molecules are small ball-and-stick molecules (r 12, spread 0.55, as
 * in covalent-bonding). Weak pulls between molecules are dashed accent
 * segments, trimmed so they stop short of the balls.
 *
 * Numbers: O–H 463 kJ/mol, so 2 × 463 = 926 kJ/mol to split water into atoms,
 * against 40.7 kJ/mol to boil it: 926 ÷ 40.7 = 22.8, "about 23 times".
 * Alkane boiling points (°C): −162, −89, −42, −0.5, 36, 69, 98, 126.
 * Chart: 140 °C at y 215, 0.594 units per °C, so 0 °C at y 298, 25 °C at y 283.
 */

type Entities = Record<string, Entity>;
type P = [number, number];

const small = (x: number, y: number, angle: number) =>
	molecule(x, y, 'water', { mode: 'ball', r: 12, spread: 0.55, angle, lonePairs: [] });

function pull(id: string, [x1, y1]: P, [x2, y2]: P, trim = 24): Entities {
	const d = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / d;
	const uy = (y2 - y1) / d;
	return {
		[id]: segment(x1 + ux * trim, y1 + uy * trim, x2 - ux * trim, y2 - uy * trim, {
			tone: 'accent',
			dashed: true,
			width: 2
		})
	};
}

// ── Step 2: ice, water, steam ───────────────────────────────────────────────
type State = 'ice' | 'water' | 'steam';
const RING: P[] = [0, 60, 120, 180, 240, 300].map((a) => [
	300 + 76 * Math.cos((a * Math.PI) / 180),
	235 - 76 * Math.sin((a * Math.PI) / 180)
]);
const LAYOUT: Record<State, { at: P[]; turn: number[]; pulls: [number, number][] }> = {
	ice: {
		at: [[300, 235], ...RING],
		turn: [0, 0, 0, 0, 0, 0, 0],
		pulls: [
			[0, 1],
			[0, 2],
			[0, 3],
			[0, 4],
			[0, 5],
			[0, 6],
			[1, 2],
			[2, 3],
			[3, 4],
			[4, 5],
			[5, 6],
			[6, 1]
		]
	},
	water: {
		at: [
			[300, 268],
			[380, 288],
			[338, 196],
			[240, 205],
			[215, 290],
			[300, 322],
			[420, 215]
		],
		turn: [20, -50, 110, 70, -120, 160, 40],
		pulls: [
			[0, 1],
			[0, 2],
			[0, 3],
			[0, 4],
			[2, 6],
			[1, 6],
			[4, 5]
		]
	},
	steam: {
		at: [
			[165, 115],
			[425, 110],
			[300, 175],
			[185, 250],
			[420, 230],
			[270, 312],
			[425, 315]
		],
		turn: [60, -30, 150, -100, 10, 120, -160],
		pulls: []
	}
};

const STATES: Record<
	State,
	{ name: string; temp: string; metrics: Record<string, string | number> }
> = {
	ice: { name: 'ice (solid)', temp: '−10 °C', metrics: { inside: 0, between: 'all held' } },
	water: {
		name: 'water (liquid)',
		temp: '50 °C',
		metrics: { inside: 0, between: 'some held' }
	},
	steam: { name: 'steam (gas)', temp: '120 °C', metrics: { inside: 0, between: 'none held' } }
};

function molecules(s: State): Entities {
	const L = LAYOUT[s];
	const out: Entities = {
		box: rect(120, 70, 360, 280, { tone: 'muted', fill: 0 })
	};
	L.at.forEach(([x, y], i) => (out[`w${i}`] = small(x, y, L.turn[i]!)));
	L.pulls.forEach(([a, b], k) => Object.assign(out, pull(`p${k}`, L.at[a]!, L.at[b]!)));
	return out;
}

function stateScene(t: number) {
	const s: State = t < 0 ? 'ice' : t < 100 ? 'water' : 'steam';
	const d = STATES[s];
	return {
		scene: {
			entities: {
				...molecules(s),
				name: text(630, 120, d.name, { size: 22 }),
				temp: text(630, 160, d.temp, { size: 20, tone: 'muted' }),
				whole: text(630, 215, 'every molecule still $\\ce{H2O}$', { size: 17, tone: 'result' }),
				keyP: segment(540, 300, 580, 300, { tone: 'accent', dashed: true, width: 2 }),
				keyL: text(592, 300, 'weak pull', { size: 16, anchor: 'start' })
			}
		},
		metrics: { ...d.metrics, bp: '?' }
	};
}

// ── Step 3: the bubbles ─────────────────────────────────────────────────────
function bubbleScene(revealed: boolean): Entities {
	const out: Entities = {
		flame: burner('bunsen', 190, 425, { flame: 0.4, air: true }),
		pot: glass('beaker', 190, 240, {
			fill: 0.75,
			liquid: 'blue',
			bubbles: 8,
			label: 'boiling water, 100 °C'
		}),
		z1: segment(225, 160, 425, 120, { tone: 'muted', dashed: true, width: 1.2 }),
		z2: segment(225, 180, 425, 320, { tone: 'muted', dashed: true, width: 1.2 }),
		lens: circle(530, 220, 110, { tone: 'muted' }),
		cap: text(530, 360, 'inside one bubble', { size: 17, tone: 'muted' })
	};
	if (revealed) {
		out.b0 = small(490, 170, 30);
		out.b1 = small(580, 190, -60);
		out.b2 = small(500, 265, 140);
		out.b3 = small(575, 275, -150);
		out.ans = text(530, 395, 'steam: whole $\\ce{H2O}$ molecules', { size: 18, tone: 'result' });
	} else out.q = text(530, 220, '?', { size: 40, tone: 'unknown' });
	return out;
}

// ── Step 5: chains ──────────────────────────────────────────────────────────
const NAMES = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'];
const BP = [-162, -89, -42, -0.5, 36, 69, 98, 126];
const K = 190 / 320;
const Y0 = 215 + 140 * K;
const yOf = (t: number) => Y0 - t * K;
const barX = (i: number) => 160 + i * 70;

/** A flat straight-chain alkane: carbons in a row, H above, below and at the ends. */
function chain(n: number) {
	const s = 40;
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < n; i++) {
		els.push('C');
		xy.push(i * s, 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	}
	const addH = (c: number, x: number, y: number) => {
		els.push('H');
		xy.push(x, y);
		bonds.push(c, els.length - 1, 1);
	};
	for (let i = 0; i < n; i++) {
		addH(i, i * s, -34);
		addH(i, i * s, 34);
	}
	addH(0, -34, 0);
	addH(n - 1, (n - 1) * s + 34, 0);
	return molecule(400 - ((n - 1) * s) / 2, 110, { els, xy, bonds }, { mode: 'ball', r: 11 });
}

const sub = (k: number) => (k > 1 ? `${k}` : '');
const fmt = (t: number) => (t < 0 ? `−${Math.abs(t)}` : `${t}`);

function chainScene(n: number) {
	const i = Math.max(1, Math.min(8, Math.round(n))) - 1;
	const out: Entities = {
		[`chain${i + 1}`]: chain(i + 1),
		name: text(
			400,
			185,
			`${NAMES[i]}, $\\ce{C${sub(i + 1)}H${2 * i + 4}}$: boils at ${fmt(BP[i]!)} °C`,
			{ size: 19 }
		),
		zero: segment(120, Y0, 700, Y0, { width: 1.5 }),
		zeroL: text(112, Y0, '0 °C', { size: 14, anchor: 'end', tone: 'muted' }),
		room: segment(120, yOf(25), 700, yOf(25), { tone: 'blue', dashed: true, width: 1.5 }),
		roomL: text(125, yOf(25) - 14, 'room temperature (25 °C)', {
			size: 14,
			anchor: 'start',
			tone: 'blue'
		})
	};
	BP.forEach((t, k) => {
		const top = Math.min(yOf(t), Y0);
		const h = Math.max(1.5, Math.abs(yOf(t) - Y0));
		out[`bar${k}`] = rect(barX(k) - 20, top, 40, h, {
			tone: k === i ? 'accent' : 'muted',
			fill: k === i ? 0.7 : 0.25
		});
		out[`n${k}`] = text(barX(k), 418, `${k + 1} C`, {
			size: 14,
			tone: k === i ? 'accent' : 'muted'
		});
	});
	return {
		scene: { entities: out },
		metrics: {
			inside: 0,
			between: i < 4 ? 'weak' : 'stronger',
			bp: `${fmt(BP[i]!)} °C`
		}
	};
}

// ── Step 6: water's extra pull ──────────────────────────────────────────────
function waterScene(): Entities {
	const w1 = molecule(470, 190, 'water', { mode: 'ball' });
	const w2 = molecule(610, 215, 'water', { mode: 'ball' });
	const h = moleculeAtom(w1, 2);
	const o = moleculeAtom(w2, 0);
	return {
		meth: molecule(200, 190, 'methane', { mode: 'ball' }),
		mL: text(200, 300, 'methane, $\\ce{CH4}$', { size: 19 }),
		mB: text(200, 335, 'boils at −162 °C', { size: 18, tone: 'muted' }),
		w1,
		w2,
		...pull('hb', h, o, 16),
		wL: text(540, 300, 'water, $\\ce{H2O}$', { size: 19 }),
		wB: text(540, 335, 'boils at 100 °C', { size: 18, tone: 'accent' }),
		note: text(400, 395, 'about the same size, 262 °C apart', { size: 18, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'simple-molecules',
	title: 'Simple molecules: why water boils at 100 °C',
	summary:
		'Water’s bonds need over 2000 °C to break, yet a kettle boils it at 100 °C. Find out what boiling really pulls apart, and why LPG is a gas.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['covalent-bonding', 'changes-of-state'],
	metrics: [
		{ key: 'inside', label: 'Bonds broken inside' },
		{ key: 'between', label: 'Pulls between molecules' },
		{ key: 'bp', label: 'Boiling point' }
	],
	goals: [
		{ text: 'See that melting and boiling separate whole molecules', step: 2 },
		{ text: 'Say what the bubbles in boiling water are made of', step: 3 },
		{
			text: 'Explain why simple molecular substances melt and boil at low temperatures',
			step: 4
		},
		{ text: 'Describe how boiling points rise as molecules get bigger', step: 5 },
		{
			text: 'List the properties of simple molecular substances, including that they do not conduct',
			step: 7
		}
	],
	steps: [
		{
			short: 'Strong but boils',
			chapter: 'problem',
			title: 'Strong bonds, so why such a low boiling point?',
			body: [
				'Water’s O–H bonds are strong covalent bonds: water only starts to fall apart into atoms above about 2000 °C. Salt melts at 801 °C.',
				'Yet ice melts at 0 °C, and a kettle or pressure cooker boils water at around 100 °C. <b>If the bonds are so strong, what is breaking at 100 °C?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Water boils at 100 °C at normal air pressure. A pressure cooker raises the pressure, so water inside boils at about 120 °C.'
			},
			changes: ['+ boiling water on a burner', '+ the question'],
			metrics: { inside: '?', between: '?', bp: '100 °C' },
			scene: {
				entities: {
					flame: burner('bunsen', 190, 425, { flame: 0.4, air: true }),
					pot: glass('beaker', 190, 240, {
						fill: 0.75,
						liquid: 'blue',
						bubbles: 8,
						label: 'boiling water, 100 °C'
					}),
					f1: text(560, 120, 'O–H bonds break: over 2000 °C', { size: 18 }),
					f2: text(560, 165, 'salt melts: 801 °C', { size: 18 }),
					f3: text(560, 210, 'ice melts: 0 °C', { size: 18 }),
					f4: text(560, 255, 'water boils: 100 °C', { size: 18 }),
					q: text(560, 330, 'What breaks at 100 °C?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Ice, water, steam',
			chapter: 'explore',
			title: 'Heating moves whole molecules apart',
			body: [
				'Drag the temperature from ice to steam. Each water molecule is held together by strong covalent bonds. Between the molecules there are only <b>weak pulls</b>, drawn as dashed lines.',
				'Melting breaks some of the weak pulls, so molecules can slide past each other. Boiling breaks the rest, and the molecules fly apart. <b>Every molecule stays whole</b> the whole time.'
			],
			callout: {
				kind: 'concept',
				text: 'A substance made of separate small molecules, like water, oxygen or sugar, is called a simple molecular substance.'
			},
			changes: [
				'− the burner and facts',
				'+ seven water molecules in a box',
				'+ weak pulls between them',
				'+ slider for the temperature'
			],
			metrics: stateScene(-10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 't',
						label: 'Temperature (°C)',
						min: -10,
						max: 120,
						step: 1,
						value: -10,
						snaps: [-10, 50, 120]
					}
				]
			},
			scene: stateScene(-10).scene,
			live: (v) => stateScene(Number(v.t))
		},
		{
			short: 'The bubbles',
			chapter: 'predict',
			title: 'What is inside the bubbles?',
			body: [
				'Big bubbles rise all through a pan of boiling water. Each bubble is full of gas. What gas is it?'
			],
			revealBody: [
				'The bubbles are <b>steam</b>: water molecules that have broken free of their neighbours. Each one is still a whole $\\ce{H2O}$ molecule.',
				'If the bubbles were hydrogen and oxygen, the O–H bonds would have to break. A kettle is nowhere near hot enough for that.'
			],
			changes: [
				'− the molecules in a box',
				'+ boiling water and a magnifier on one bubble',
				'~ (after you answer) the molecules inside the bubble'
			],
			metrics: { inside: '?', between: 'none held', bp: '100 °C' },
			predict: {
				question: 'The bubbles in boiling water are made of…',
				choices: [
					{
						text: 'hydrogen and oxygen gas',
						hint: 'That would need the O–H bonds to break, which takes over 2000 °C. The water is at 100 °C.'
					},
					{
						text: 'air that was dissolved in the water',
						hint: 'Small air bubbles do appear when you start heating, but big bubbles keep coming long after that air has gone.'
					},
					{ text: 'water molecules: steam', correct: true },
					{
						text: 'heat',
						hint: 'Heat is energy, not a substance. It cannot fill a bubble; something made of particles must.'
					}
				]
			},
			scene: { entities: bubbleScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bubbleScene(true) },
							metrics: { inside: 0, between: 'none held', bp: '100 °C' }
						}
					: {}
		},
		{
			short: 'Weak pulls',
			chapter: 'derive',
			title: 'Boiling only has to beat the weak pulls',
			body: [
				'Compare the energy needed. To boil some water, you only pull the molecules away from each other. To break the same water into atoms, you must break every O–H bond: about <b>23 times as much energy</b>.',
				'So the temperature a simple molecular substance melts or boils at depends on the <b>weak pulls between molecules</b>, not on its strong bonds. Weak pulls give low melting and boiling points.'
			],
			callout: {
				kind: 'warn',
				text: 'Melting or boiling a simple molecular substance never breaks its covalent bonds. If it did, steam would be hydrogen and oxygen, and ice would melt into atoms.'
			},
			changes: [
				'− the boiling water and the magnifier',
				'+ energy bars: boiling against breaking bonds'
			],
			metrics: { inside: 0, between: 'weak', bp: '100 °C' },
			scene: {
				entities: {
					l1: text(230, 115, 'boil: pull whole molecules apart', { size: 18, anchor: 'start' }),
					b1: rect(230, 135, 20, 40, { tone: 'teal', fill: 0.7 }),
					v1: text(262, 155, '1 part', { size: 18, anchor: 'start', tone: 'teal' }),
					l2: text(230, 230, 'break every O–H bond into atoms', { size: 18, anchor: 'start' }),
					b2: rect(230, 250, 455, 40, { tone: 'accent', fill: 0.7 }),
					v2: text(697, 270, '23 parts', { size: 18, anchor: 'start', tone: 'accent' }),
					rule: text(400, 370, 'Boiling breaks only the weak pulls between molecules', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Bigger molecules',
			chapter: 'explore',
			title: 'Bigger molecules pull harder',
			body: [
				'Drag the slider to make the molecule longer. These are the alkanes, made of carbon and hydrogen. Methane is natural gas; propane and butane are in LPG; octane is in petrol.',
				'Bigger molecules have more electrons and more surface to touch their neighbours, so the <b>pulls between them are stronger</b> and the boiling point rises. The first four boil below room temperature, so they are gases.'
			],
			callout: {
				kind: 'tip',
				text: 'An LPG cylinder holds butane as a liquid because it is squashed under pressure. Open the valve and it boils into a gas, even on a cold morning.'
			},
			changes: [
				'− the energy bars',
				'+ a chain molecule',
				'+ chart of boiling points',
				'+ slider for the number of carbons'
			],
			metrics: chainScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbon atoms', min: 1, max: 8, step: 1, value: 1 }]
			},
			scene: chainScene(1).scene,
			live: (v) => chainScene(Number(v.n))
		},
		{
			short: 'Water is special',
			chapter: 'insight',
			title: 'Why water boils so high',
			body: [
				'Methane and water molecules are about the same size, so you would expect similar boiling points. But methane boils at −162 °C and water at 100 °C.',
				'Water’s molecules pull on each other <b>extra strongly</b>: the oxygen of one molecule holds the hydrogen of the next. These special pulls are called <b>hydrogen bonds</b>, and a later lesson explains them.'
			],
			callout: {
				kind: 'insight',
				text: 'Without hydrogen bonds, water would boil far below 0 °C. There would be no liquid water on Earth, and no life as we know it.'
			},
			changes: [
				'− the chain and the chart',
				'+ methane next to two water molecules',
				'+ water’s extra pull'
			],
			metrics: { inside: 0, between: 'extra strong', bp: '100 °C' },
			scene: { entities: waterScene() }
		},
		{
			short: 'Their properties',
			chapter: 'insight',
			title: 'What simple molecular substances are like',
			body: [
				'Simple molecular substances have <b>low melting and boiling points</b>. Many are gases or liquids at room temperature. The solid ones, like iodine and sugar, melt easily.',
				'They <b>do not conduct electricity</b>, not even when melted. Their molecules have no overall charge, and no electrons are free to move.'
			],
			callout: {
				kind: 'concept',
				text: 'Dry ice is solid carbon dioxide. At normal pressure it turns straight into gas at −78 °C without melting.'
			},
			changes: ['− methane and water', '+ table of four simple molecular substances'],
			metrics: { inside: 0, between: 'weak', bp: 'low' },
			scene: {
				entities: {
					props: table(
						95,
						70,
						[
							['Substance', 'Formula', 'Melts', 'Boils'],
							['oxygen', '$\\ce{O2}$', '−218 °C', '−183 °C'],
							['carbon dioxide', '$\\ce{CO2}$', '—', '−78 °C'],
							['water', '$\\ce{H2O}$', '0 °C', '100 °C'],
							['iodine', '$\\ce{I2}$', '114 °C', '184 °C']
						],
						{ colW: [190, 130, 140, 140], rowH: 46, size: 17 }
					),
					cond: text(400, 350, 'Conducts electricity? None of them.', { size: 20, tone: 'result' }),
					why: text(400, 390, 'molecules have no charge; no free electrons', {
						size: 17,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A simple molecular substance is made of separate small molecules.</li><li>Inside each molecule: <b>strong covalent bonds</b>. Between molecules: <b>weak pulls</b>.</li><li>Melting and boiling break only the weak pulls, so melting and boiling points are low.</li><li>Bigger molecules pull harder, so they boil higher; water’s hydrogen bonds make it boil at 100 °C.</li><li>They do not conduct: no charged particles are free to move.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: diamond is covalent too, so why is it the hardest natural substance?'
			},
			changes: ['− the table', '+ water molecules with weak pulls', '+ the rules'],
			metrics: { inside: 0, between: 'weak', bp: 'low' },
			scene: {
				entities: {
					...molecules('water'),
					r1: text(630, 130, 'strong bonds inside', { size: 18 }),
					r2: text(630, 175, 'weak pulls between', { size: 18, tone: 'accent' }),
					r3: text(630, 220, 'low boiling point', { size: 18 }),
					r4: text(630, 265, 'no conducting', { size: 18 }),
					keyP: segment(540, 320, 580, 320, { tone: 'accent', dashed: true, width: 2 }),
					keyL: text(592, 320, 'weak pull', { size: 16, anchor: 'start' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Solid iodine is warmed and turns into a purple vapour. What breaks?',
			choices: [
				{ text: 'The I–I bonds inside the molecules' },
				{ text: 'The weak pulls between the molecules', correct: true },
				{ text: 'The iodine atoms themselves' },
				{ text: 'The ionic bonds in the lattice' }
			],
			explain:
				'Iodine is made of simple $\\ce{I2}$ molecules. Turning it into a gas only separates whole molecules; the strong covalent bonds stay.'
		},
		{
			kind: 'choice',
			question: 'Which of these alkanes has the highest boiling point?',
			choices: [
				{ text: 'Methane' },
				{ text: 'Propane' },
				{ text: 'Octane', correct: true },
				{ text: 'Butane' }
			],
			explain:
				'Octane has the biggest molecules, so the pulls between its molecules are strongest. It is a liquid in petrol; the others are gases.'
		}
	]
};

export default lesson;
