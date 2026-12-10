import type { Entity, Tone } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/09-tests-for-ions.md
 * Colours: IGCSE 0620 values (flames Li red, Na yellow, Ca orange-red,
 * Cu blue-green; hydroxides Cu²⁺ light blue, Fe³⁺ red-brown, Ca²⁺ white,
 * Zn²⁺ white and dissolves in excess). Ionic equations checked for atoms
 * and charge (see the storyboard). No kit entity for a coloured flame, a
 * wire loop or a wide ion: a teardrop polygon, a segment with a circle,
 * and rounded polygons with a label.
 */

type Entities = Record<string, Entity>;

const POWDER = '#d4d4d4';
const CLEAR = '#e3eef2';

/** A rounded pill with a label: room for a wide ion such as SO₄²⁻. */
function pill(cx: number, cy: number, value: string, tone: Tone, w = 30) {
	const h = 19;
	const c = 9;
	return polygon(
		[
			cx - w + c,
			cy - h,
			cx + w - c,
			cy - h,
			cx + w,
			cy - h + c,
			cx + w,
			cy + h - c,
			cx + w - c,
			cy + h,
			cx - w + c,
			cy + h,
			cx - w,
			cy + h - c,
			cx - w,
			cy - h + c
		],
		{ tone, fill: 0.55, width: 2, label: value }
	);
}

// ── Steps 1, 8 and 9: the jars ─────────────────────────────────────────────
const JARS = [
	{ x: 150, name: 'jar A', salt: 'sodium chloride', clue: 'yellow + AgNO₃' },
	{ x: 400, name: 'jar B', salt: 'calcium carbonate', clue: 'orange-red + fizz' },
	{ x: 650, name: 'jar C', salt: 'zinc sulfate', clue: 'NaOH + BaCl₂' }
];
const jar = (i: number, x: number, base = 300) =>
	glass('jar', x, base, {
		w: 110,
		h: 130,
		solid: 0.5,
		solidColor: POWDER,
		label: JARS[i]!.name
	});

function namedJars(): Entities {
	const out: Entities = {};
	JARS.forEach((j, i) => {
		out[`j${i}`] = jar(i, j.x);
		out[`jn${i}`] = text(j.x, 348, j.salt, { size: 17, tone: 'result' });
		out[`jc${i}`] = text(j.x, 130, j.clue, { size: 17, bold: false });
	});
	return out;
}

// ── Steps 3 and 4: flame tests ──────────────────────────────────────────────
type Metal = 'li' | 'na' | 'ca' | 'cu';
const FLAMES: Record<
	Metal,
	{ name: string; ion: string; ionText: string; colour: string; tone: Tone; seen: string }
> = {
	li: {
		name: 'lithium',
		ion: '$\\ce{Li+}$',
		ionText: 'lithium, Li⁺',
		colour: 'red',
		tone: 'error',
		seen: 'red fireworks'
	},
	na: {
		name: 'sodium',
		ion: '$\\ce{Na+}$',
		ionText: 'sodium, Na⁺',
		colour: 'yellow',
		tone: 'given',
		seen: 'yellow street lamps'
	},
	ca: {
		name: 'calcium',
		ion: '$\\ce{Ca^2+}$',
		ionText: 'calcium, Ca²⁺',
		colour: 'orange-red',
		tone: 'accent',
		seen: 'orange fireworks'
	},
	cu: {
		name: 'copper',
		ion: '$\\ce{Cu^2+}$',
		ionText: 'copper, Cu²⁺',
		colour: 'blue-green',
		tone: 'teal',
		seen: 'green fireworks'
	}
};

function flameRig(tone: Tone): Entities {
	return {
		bunsen: burner('bunsen', 220, 420, { flame: 0, air: true }),
		flame: polygon([204, 330, 236, 330, 241, 300, 232, 262, 220, 215, 208, 262, 199, 300], {
			tone,
			fill: 0.7,
			width: 1.5
		}),
		wire: segment(340, 205, 240, 266, { width: 3, tone: 'muted' }),
		loop: circle(235, 270, 6, { tone: 'muted' })
	};
}

function flameTest(m: Metal) {
	const d = FLAMES[m];
	return {
		scene: {
			entities: {
				...flameRig(d.tone),
				facts: panel(
					430,
					90,
					340,
					[`Metal ion: ${d.name}, ${d.ion}`, `Flame colour: ${d.colour}`, `Seen in: ${d.seen}`],
					{ title: 'Flame test', size: 18, highlight: 2 }
				)
			}
		},
		metrics: { test: 'flame test', result: `${d.colour} flame`, ion: d.ionText }
	};
}

function yellowFlame(revealed: boolean): Entities {
	const out: Entities = {
		...flameRig('given'),
		jarL: text(220, 120, 'jar A', { size: 18 })
	};
	if (revealed) {
		out.s1 = text(580, 130, 'sodium chloride', { size: 18, bold: false });
		out.s2 = text(580, 170, 'sodium carbonate', { size: 18, bold: false });
		out.s3 = text(580, 210, 'sodium sulfate', { size: 18, bold: false });
		out.all = text(580, 260, 'all give a yellow flame', { size: 18, tone: 'result' });
	} else {
		out.q = text(580, 150, 'Is it sodium chloride?', { size: 22, tone: 'unknown' });
	}
	return out;
}

// ── Step 5: sodium hydroxide ────────────────────────────────────────────────
type Ion = 'cu' | 'fe' | 'ca' | 'zn';
const HYDROXIDES: Record<
	Ion,
	{
		ion: string;
		ionText: string;
		solution: string;
		solid: string;
		word: string;
		excess: 'stays' | 'dissolves';
		eq: string;
	}
> = {
	cu: {
		ion: 'copper(II), $\\ce{Cu^2+}$',
		ionText: 'copper(II), Cu²⁺',
		solution: '#9cc3ea',
		solid: '#5b9bd5',
		word: 'light blue',
		excess: 'stays',
		eq: '$\\ce{Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s)}$'
	},
	fe: {
		ion: 'iron(III), $\\ce{Fe^3+}$',
		ionText: 'iron(III), Fe³⁺',
		solution: '#e8d48a',
		solid: '#a0522d',
		word: 'red-brown',
		excess: 'stays',
		eq: '$\\ce{Fe^3+(aq) + 3OH^-(aq) -> Fe(OH)3(s)}$'
	},
	ca: {
		ion: 'calcium, $\\ce{Ca^2+}$',
		ionText: 'calcium, Ca²⁺',
		solution: CLEAR,
		solid: POWDER,
		word: 'white',
		excess: 'stays',
		eq: '$\\ce{Ca^2+(aq) + 2OH^-(aq) -> Ca(OH)2(s)}$'
	},
	zn: {
		ion: 'zinc, $\\ce{Zn^2+}$',
		ionText: 'zinc, Zn²⁺',
		solution: CLEAR,
		solid: POWDER,
		word: 'white',
		excess: 'dissolves',
		eq: '$\\ce{Zn^2+(aq) + 2OH^-(aq) -> Zn(OH)2(s)}$'
	}
};

function hydroxide(k: Ion) {
	const d = HYDROXIDES[k];
	const tube = (x: number, solid: number, label: string) =>
		glass('tube', x, 380, {
			w: 60,
			h: 220,
			fill: 0.55,
			liquid: d.solution,
			liquidAlpha: 0.5,
			solid,
			solidColor: d.solid,
			label
		});
	const result =
		k === 'zn'
			? 'white, dissolves in excess'
			: k === 'ca'
				? 'white, stays in excess'
				: `${d.word} solid`;
	return {
		scene: {
			entities: {
				few: tube(170, 0.14, 'a few drops'),
				excess: tube(330, d.excess === 'stays' ? 0.14 : 0, 'excess'),
				facts: panel(
					430,
					60,
					340,
					[`Ion: ${d.ion}`, `Precipitate: ${d.word}`, `In excess: ${d.excess}`],
					{ title: 'Sodium hydroxide test', size: 18, highlight: 2 }
				),
				eq: text(600, 300, d.eq, { size: 17, w: 350 })
			}
		},
		metrics: { test: 'add sodium hydroxide', result, ion: d.ionText }
	};
}

// ── Step 7: the other ion ───────────────────────────────────────────────────
type Anion = 'co3' | 'cl' | 'so4';
const ANIONS: Record<
	Anion,
	{ lines: string[]; eq: string; metrics: Record<string, string>; bubbles: number; solid: number }
> = {
	co3: {
		lines: ['Add dilute acid', 'See: fizzing', 'Gas turns limewater milky'],
		eq: '$\\ce{CO3^2- + 2H+ -> H2O + CO2}$',
		metrics: {
			test: 'dilute acid',
			result: 'fizzing, limewater milky',
			ion: 'carbonate, CO₃²⁻'
		},
		bubbles: 10,
		solid: 0
	},
	cl: {
		lines: ['Add dilute nitric acid', 'Then silver nitrate', 'See: white precipitate'],
		eq: '$\\ce{Ag+(aq) + Cl^-(aq) -> AgCl(s)}$',
		metrics: {
			test: 'acid, then silver nitrate',
			result: 'white precipitate',
			ion: 'chloride, Cl⁻'
		},
		bubbles: 0,
		solid: 0.14
	},
	so4: {
		lines: ['Add dilute hydrochloric acid', 'Then barium chloride', 'See: white precipitate'],
		eq: '$\\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}$',
		metrics: {
			test: 'acid, then barium chloride',
			result: 'white precipitate',
			ion: 'sulfate, SO₄²⁻'
		},
		bubbles: 0,
		solid: 0.14
	}
};

function anionTest(k: Anion) {
	const d = ANIONS[k];
	return {
		scene: {
			entities: {
				tube: glass('tube', 200, 380, {
					w: 60,
					h: 220,
					fill: 0.55,
					liquid: k === 'co3' ? '#8fb3d9' : '#e8e8e8',
					liquidAlpha: k === 'co3' ? 0.5 : 0.75,
					solid: d.solid,
					solidColor: POWDER,
					bubbles: d.bubbles,
					phase: 0.3
				}),
				facts: panel(430, 60, 340, d.lines, { title: 'Test', size: 18, highlight: 2 }),
				eq: text(600, 300, d.eq, { size: 18, w: 350 })
			}
		},
		metrics: d.metrics
	};
}

// ── Step 8: solve the jars ──────────────────────────────────────────────────
const RESULTS: string[][] = [
	[
		'Flame: yellow → sodium ion',
		'Dilute acid: no fizz → not a carbonate',
		'Silver nitrate: white solid → chloride',
		'So: sodium chloride'
	],
	[
		'Flame: orange-red → calcium ion',
		'Dilute acid: fizzes → a carbonate',
		'Limewater turns milky: the gas is CO₂',
		'So: calcium carbonate'
	],
	[
		'Flame: no colour',
		'NaOH: white, dissolves in excess → zinc',
		'Barium chloride: white solid → sulfate',
		'So: zinc sulfate'
	]
];

function solve(i: number) {
	return {
		scene: {
			entities: {
				[`j${i}`]: jar(i, 190, 330),
				res: panel(370, 70, 400, RESULTS[i]!, { title: 'Results', size: 17, highlight: 3 })
			}
		},
		metrics: { test: 'flame + one more', result: 'see the panel', ion: JARS[i]!.salt }
	};
}

// ── Step 6: spectator ions ──────────────────────────────────────────────────
function spectators(): Entities {
	const out: Entities = {
		eq: text(400, 50, '$\\ce{Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s)}$', { size: 24, w: 600 }),
		big: glass('beaker', 200, 400, { w: 320, h: 280, fill: 0.85, liquid: CLEAR, liquidAlpha: 0.4 }),
		so0: pill(120, 260, '$\\ce{SO4^2-}$', 'muted'),
		so1: pill(280, 260, '$\\ce{SO4^2-}$', 'muted'),
		cu0: pill(130, 350, '$\\ce{Cu(OH)2}$', 'blue', 47),
		cu1: pill(270, 350, '$\\ce{Cu(OH)2}$', 'blue', 47),
		states: panel(
			400,
			110,
			370,
			[
				'(aq): dissolved in water',
				'(s): a solid, the precipitate',
				'$\\ce{Na+}$ and $\\ce{SO4^2-}$ don’t change',
				'They are spectator ions'
			],
			{ title: 'State symbols', size: 18, highlight: 3 }
		),
		charge: text(585, 345, 'charge: +2 + 2 × (−1) = 0', { size: 17, bold: false })
	};
	[80, 150, 220, 290].forEach(
		(x, i) => (out[`na${i}`] = counter(x, 185, { r: 18, tone: 'given', text: '$\\ce{Na+}$' }))
	);
	return out;
}

const asMetal = (v: unknown): Metal => (v === 'na' || v === 'ca' || v === 'cu' ? v : 'li');
const asIon = (v: unknown): Ion => (v === 'fe' || v === 'ca' || v === 'zn' ? v : 'cu');
const asAnion = (v: unknown): Anion => (v === 'cl' || v === 'so4' ? v : 'co3');

const lesson: LessonInput = {
	id: 'tests-for-ions',
	title: 'Testing for gases and ions',
	summary:
		'Three jars of white powder have lost their labels. Flames, sodium hydroxide, silver nitrate and barium chloride name every one, without a single taste.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['acids-and-metals', 'state-symbols'],
	metrics: [
		{ key: 'test', label: 'Test' },
		{ key: 'result', label: 'Result' },
		{ key: 'ion', label: 'Ion found' }
	],
	goals: [
		{ text: 'Name the test for each common gas', step: 2 },
		{ text: 'Use flame tests to find the metal ion in a salt', step: 3 },
		{
			text: 'Use sodium hydroxide to find a metal ion by the colour of its precipitate',
			step: 5
		},
		{ text: 'Write an ionic equation with state symbols and explain spectator ions', step: 6 },
		{ text: 'Test for carbonate, chloride and sulfate ions', step: 7 }
	],
	steps: [
		{
			short: 'Lost labels',
			chapter: 'problem',
			title: 'Which jar is which?',
			body: [
				'Three jars in a school store have lost their labels. The list says they hold sodium chloride, calcium carbonate and zinc sulfate, but all three are white powders. Which is which?',
				'Tasting is never allowed in a lab. Instead, chemists use <b>tests</b>: quick reactions that give a colour, a solid or a gas for one particular ion.'
			],
			callout: {
				kind: 'concept',
				text: 'A salt is made of two kinds of ion: a metal ion, like $\\ce{Na+}$, and another ion, like $\\ce{Cl-}$. To name it, find both.'
			},
			changes: ['+ three unlabelled jars', '+ the three possible salts'],
			metrics: { test: '?', result: '?', ion: '?' },
			scene: {
				entities: {
					list: text(400, 60, 'sodium chloride · calcium carbonate · zinc sulfate', { size: 18 }),
					...Object.fromEntries(JARS.map((j, i) => [`j${i}`, jar(i, j.x)])),
					...Object.fromEntries(
						JARS.map((j, i) => [`jq${i}`, text(j.x, 348, '?', { size: 24, tone: 'unknown' })])
					),
					ask: text(400, 400, 'Name each one without tasting it', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Five gases',
			chapter: 'insight',
			title: 'Every common gas has its own test',
			body: [
				'You met two gas tests in an earlier lesson: hydrogen pops with a lit splint, and carbon dioxide turns limewater milky. Limewater goes milky because tiny grains of solid calcium carbonate form in it.',
				'Three more complete the set. Oxygen <b>relights a glowing splint</b>. Chlorine bleaches damp litmus paper. Ammonia, the only common alkaline gas, turns damp red litmus <b>blue</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Chlorine and ammonia are toxic and choking. They are tested in tiny amounts, in a fume cupboard, by a teacher.'
			},
			changes: ['− jars', '+ table of gas tests', '+ why limewater turns milky'],
			metrics: { test: '?', result: '?', ion: '?' },
			scene: {
				entities: {
					gases: table(
						20,
						50,
						[
							['Gas', 'Test', 'Result'],
							['hydrogen, $\\ce{H2}$', 'lit splint', 'squeaky pop'],
							['oxygen, $\\ce{O2}$', 'glowing splint', 'relights'],
							['carbon dioxide, $\\ce{CO2}$', 'bubble through limewater', 'limewater turns milky'],
							['chlorine, $\\ce{Cl2}$', 'damp blue litmus paper', 'turns red, then bleached white'],
							['ammonia, $\\ce{NH3}$', 'damp red litmus paper', 'turns blue']
						],
						{ colW: [230, 250, 280], rowH: 52, size: 16 }
					),
					lime: text(400, 400, '$\\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$', { size: 20, w: 500 })
				}
			}
		},
		{
			short: 'Flame tests',
			chapter: 'explore',
			title: 'Each metal ion colours a flame',
			body: [
				'Dip a clean wire loop in a little of the solid and hold it in a hot, blue Bunsen flame. Switch between the salts. Each metal ion gives the flame its <b>own colour</b>, whatever the other ion in the salt is.',
				'Potassium, $\\ce{K+}$, gives a faint <b>lilac</b> (pale purple). This is where the colours of Diwali fireworks come from: each one holds a different metal compound.'
			],
			callout: {
				kind: 'concept',
				text: 'Goggles on, a tiny amount of solid on a clean wire, and the flame lit and watched by a teacher. Why each metal has its own colour is explained in a later lesson.'
			},
			changes: [
				'− gas table',
				'+ Bunsen with a coloured flame',
				'+ switch: lithium, sodium, calcium, copper'
			],
			metrics: flameTest('li').metrics,
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Salt in the flame',
				value: 'li',
				options: [
					{ value: 'li', label: 'Lithium' },
					{ value: 'na', label: 'Sodium' },
					{ value: 'ca', label: 'Calcium' },
					{ value: 'cu', label: 'Copper' }
				]
			},
			scene: flameTest('li').scene,
			live: (v) => flameTest(asMetal(v.metal))
		},
		{
			short: 'A yellow flame',
			chapter: 'predict',
			title: 'Jar A gives a yellow flame. Is it sodium chloride?',
			body: [
				'The powder from jar A turns the flame bright yellow. The list holds only one sodium salt, sodium chloride. Does the flame test prove that jar A is sodium chloride?'
			],
			revealBody: [
				'<b>Not on its own.</b> The yellow shows that sodium ions are there. Sodium carbonate and sodium sulfate also give a yellow flame, because the colour comes from the sodium alone.',
				'To be sure, you also need a test for the other ion. One test finds <b>one ion</b>.'
			],
			changes: [
				'− switch and panel',
				'~ the flame is yellow',
				'+ the question',
				'~ (after you answer) three salts with the same flame'
			],
			metrics: { test: 'flame test', result: 'yellow flame', ion: '?' },
			predict: {
				question: 'The yellow flame shows that jar A…',
				choices: [
					{
						text: 'is sodium chloride: the flame proves it',
						hint: 'Every sodium salt gives a yellow flame. Which part of the salt makes the colour?'
					},
					{ text: 'contains sodium ions; the other ion needs its own test', correct: true },
					{
						text: 'contains chloride ions',
						hint: 'Flame colours come from metal ions. Chloride ions give no colour.'
					}
				]
			},
			scene: { entities: yellowFlame(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: yellowFlame(true) },
							metrics: { test: 'flame test', result: 'yellow flame', ion: 'sodium, Na⁺' }
						}
					: {}
		},
		{
			short: 'Add sodium hydroxide',
			chapter: 'explore',
			title: 'Metal ions make coloured solids with sodium hydroxide',
			body: [
				'Dissolve a little of the salt in water and add sodium hydroxide solution drop by drop. Switch between the ions. Most metal ions make a solid that doesn’t dissolve, called a <b>precipitate</b>, and its colour names the metal. Iron(II), $\\ce{Fe^2+}$, gives a green one.',
				'Calcium and zinc both give white. To tell them apart, keep adding sodium hydroxide: zinc’s precipitate <b>dissolves in excess</b>, calcium’s stays.'
			],
			callout: {
				kind: 'tip',
				text: 'The Roman numeral is the ion’s charge: copper(II) is $\\ce{Cu^2+}$, iron(III) is $\\ce{Fe^3+}$.'
			},
			changes: [
				'− burner',
				'+ two test tubes',
				'+ the precipitate’s colour',
				'+ switch: copper, iron(III), calcium, zinc'
			],
			metrics: hydroxide('cu').metrics,
			interact: {
				kind: 'toggle',
				key: 'ion',
				label: 'Metal ion',
				value: 'cu',
				options: [
					{ value: 'cu', label: 'Copper(II)' },
					{ value: 'fe', label: 'Iron(III)' },
					{ value: 'ca', label: 'Calcium' },
					{ value: 'zn', label: 'Zinc' }
				]
			},
			scene: hydroxide('cu').scene,
			live: (v) => hydroxide(asIon(v.ion))
		},
		{
			short: 'Spectator ions',
			chapter: 'derive',
			title: 'Only two ions take part',
			body: [
				'Copper sulfate solution holds $\\ce{Cu^2+}$ and $\\ce{SO4^2-}$ ions; sodium hydroxide holds $\\ce{Na+}$ and $\\ce{OH-}$. When they mix, each $\\ce{Cu^2+}$ grabs two $\\ce{OH-}$ and drops out as solid copper hydroxide. The $\\ce{Na+}$ and $\\ce{SO4^2-}$ stay dissolved, unchanged.',
				'Ions that don’t change are called <b>spectator ions</b>. Leave them out and you get the <b>ionic equation</b>. The state symbols show what happens: (aq) means dissolved, (s) means solid. Atoms and charges both balance.'
			],
			callout: {
				kind: 'concept',
				text: 'The full equation is $\\ce{CuSO4 + 2NaOH -> Cu(OH)2 + Na2SO4}$. The ionic equation shows only the change you can see.'
			},
			changes: [
				'− tubes and panel',
				'+ beaker of ions after mixing',
				'+ the ionic equation',
				'+ state symbols'
			],
			metrics: {
				test: 'add sodium hydroxide',
				result: 'light blue solid',
				ion: 'copper(II), Cu²⁺'
			},
			scene: { entities: spectators() }
		},
		{
			short: 'The other ion',
			chapter: 'explore',
			title: 'Tests for carbonate, chloride and sulfate',
			body: [
				'Switch between the three tests. A <b>carbonate</b> fizzes with any dilute acid, giving carbon dioxide. A <b>chloride</b> gives a white precipitate of silver chloride with silver nitrate. A <b>sulfate</b> gives a white precipitate of barium sulfate with barium chloride.',
				'For the chloride test, use nitric acid, not hydrochloric acid: hydrochloric acid would add chloride ions of its own and always give a precipitate.'
			],
			callout: {
				kind: 'warn',
				text: 'Always add the dilute acid first. It destroys any carbonate ions, which would otherwise also give a white precipitate with silver nitrate or barium chloride.'
			},
			changes: [
				'− beaker',
				'+ test tube with the result',
				'+ the steps',
				'+ switch: carbonate, chloride, sulfate'
			],
			metrics: anionTest('co3').metrics,
			interact: {
				kind: 'toggle',
				key: 'anion',
				label: 'Ion to test for',
				value: 'co3',
				options: [
					{ value: 'co3', label: 'Carbonate' },
					{ value: 'cl', label: 'Chloride' },
					{ value: 'so4', label: 'Sulfate' }
				]
			},
			scene: anionTest('co3').scene,
			live: (v) => anionTest(asAnion(v.anion))
		},
		{
			short: 'Solve the jars',
			chapter: 'insight',
			title: 'Two ions each: the jars are named',
			body: [
				'Switch between the jars. For each one, a test for the metal ion and a test for the other ion together give the <b>name of the salt</b>. Jar C gives no flame colour, so its metal ion is found with sodium hydroxide instead.',
				'Water-testing labs work the same way. A red-brown solid with sodium hydroxide means iron in the water; a white precipitate with barium chloride means sulfate.'
			],
			callout: {
				kind: 'tip',
				text: 'Do the tests on fresh small samples each time, so one test can’t spoil the next.'
			},
			changes: ['− tube', '~ one jar at a time', '+ the results', '+ switch: jar A, B, C'],
			metrics: solve(0).metrics,
			interact: {
				kind: 'toggle',
				key: 'jar',
				label: 'Jar',
				value: 'a',
				options: [
					{ value: 'a', label: 'Jar A' },
					{ value: 'b', label: 'Jar B' },
					{ value: 'c', label: 'Jar C' }
				]
			},
			scene: solve(0).scene,
			live: (v) => solve(v.jar === 'b' ? 1 : v.jar === 'c' ? 2 : 0)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Gases: hydrogen pops, oxygen relights a glowing splint, carbon dioxide turns limewater milky, chlorine bleaches damp litmus, ammonia turns damp red litmus blue.</li><li><b>Flame tests</b> find metal ions: lithium red, sodium yellow, potassium lilac, calcium orange-red, copper blue-green.</li><li><b>Sodium hydroxide</b> gives coloured precipitates: copper(II) light blue, iron(II) green, iron(III) red-brown; zinc’s white solid dissolves in excess.</li><li>Carbonate fizzes with acid; chloride gives white with silver nitrate; sulfate gives white with barium chloride. Add acid first.</li><li>An <b>ionic equation</b> leaves out spectator ions; (aq) is dissolved, (s) is solid.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: metals. Why do some metals fizz in acid while gold stays shiny for thousands of years?'
			},
			changes: ['− panel and toggle', '+ the three named jars'],
			metrics: { test: 'done', result: 'all named', ion: 'two per salt' },
			scene: {
				entities: namedJars()
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A gas relights a glowing splint. Which gas is it?',
			choices: [
				{ text: 'Hydrogen' },
				{ text: 'Oxygen', correct: true },
				{ text: 'Carbon dioxide' },
				{ text: 'Chlorine' }
			],
			explain:
				'Oxygen relights a glowing splint. Hydrogen pops with a lit splint, and carbon dioxide puts a flame out.'
		},
		{
			kind: 'choice',
			question:
				'Adding sodium hydroxide to a solution gives a red-brown precipitate. Which ion is present?',
			choices: [
				{ text: 'Copper(II), $\\ce{Cu^2+}$' },
				{ text: 'Iron(II), $\\ce{Fe^2+}$' },
				{ text: 'Iron(III), $\\ce{Fe^3+}$', correct: true },
				{ text: 'Zinc, $\\ce{Zn^2+}$' }
			],
			explain:
				'Iron(III) gives red-brown. Copper(II) gives light blue, iron(II) green, and zinc white.'
		}
	]
};

export default lesson;
