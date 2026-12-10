import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/01-reactivity-series.md
 * The nail, its copper coat and the metal strips are rects; atoms and ions in
 * the zoomed view are outlined circles with a text label (so labels can be
 * any size). The ladder cards keep ids m0…m10 in steps 5–8 so they slide
 * when the hydrogen marker is inserted.
 *
 * Checked: displacement wins Mg 3, Zn 2, Fe 1, Cu 0 (same order as the acid
 * fizz test). Every equation balances in atoms and charge.
 */

type Entities = Record<string, Entity>;

const BLUE = '#3f86d6';
const PALE_BLUE = '#a9c8ec';
const PALE_GREEN = '#8fd19e';
const CLEAR = '#dfe6ee';
const ACID = '#cfd8e3';
const GREY = '#9aa3ad';
const COPPER = '#c8693d';

// ── Step 1: four metals in acid ─────────────────────────────────────────────
function acidTube(x: number, bubbles: number, metal: string, name: string, y = 330) {
	return glass('tube', x, y, {
		w: 44,
		h: 170,
		fill: 0.55,
		liquid: ACID,
		liquidAlpha: 0.6,
		solid: 0.06,
		solidColor: metal,
		bubbles,
		phase: 0.4,
		label: name
	});
}

// ── Step 2: iron nail in copper sulfate ─────────────────────────────────────
function nailScene(revealed: boolean): Entities {
	const out: Entities = {
		later: text(400, 60, '20 minutes later…', { size: 20, tone: 'muted' }),
		beaker: glass('beaker', 400, 360, {
			w: 170,
			h: 190,
			fill: 0.65,
			liquid: revealed ? PALE_GREEN : BLUE,
			liquidAlpha: revealed ? 0.55 : 0.45
		}),
		nailHead: rect(420, 112, 36, 10, { tone: 'muted', fill: 0.8, width: 2 }),
		nail: rect(430, 122, 16, 210, { tone: 'muted', fill: 0.6, width: 2 }),
		nailL: text(290, 140, 'iron nail', { size: 18, anchor: 'end' }),
		nailP: segment(298, 140, 424, 160, { width: 2, tone: 'muted' }),
		solL1: text(500, 300, revealed ? 'iron sulfate' : 'copper sulfate', {
			size: 17,
			anchor: 'start'
		}),
		solL2: text(500, 324, revealed ? 'solution (pale green)' : 'solution (blue)', {
			size: 17,
			anchor: 'start',
			bold: false
		})
	};
	if (revealed) {
		out.coat = rect(428, 238, 20, 94, { tone: 'accent', fill: 0.85, width: 2 });
		out.coatL = text(300, 290, 'copper coating', { size: 17, anchor: 'end', tone: 'accent' });
		out.coatP = segment(306, 290, 424, 290, { width: 2, tone: 'accent' });
		out.eq = text(400, 410, '$\\ce{Fe + CuSO4 -> FeSO4 + Cu}$', { size: 24, tone: 'result' });
	}
	return out;
}

// ── Step 3: inside the beaker ───────────────────────────────────────────────
/** An atom or ion: outlined circle with a label inside. */
function particle(id: string, x: number, y: number, label: string, tone: Tone): Entities {
	return {
		[`${id}c`]: circle(x, y, 28, { tone }),
		[`${id}t`]: text(x, y + 1, label, { size: 16, tone })
	};
}

function zoomScene(): Entities {
	return {
		surf: rect(40, 80, 150, 270, { tone: 'muted', fill: 0.25, width: 2 }),
		sol: rect(190, 80, 570, 270, { tone: 'blue', fill: 0.08, width: 2 }),
		surfL: text(115, 55, 'nail surface', { size: 17 }),
		solL: text(475, 55, 'copper sulfate solution', { size: 17 }),
		...particle('fa', 160, 115, 'Fe', 'muted'),
		...particle('cuA', 160, 185, 'Cu', 'accent'),
		...particle('fb', 160, 255, 'Fe', 'muted'),
		...particle('fc', 160, 320, 'Fe', 'muted'),
		...particle('fe2', 290, 125, '$\\ce{Fe^2+}$', 'result'),
		...particle('c1', 345, 270, '$\\ce{Cu^2+}$', 'blue'),
		...particle('c2', 530, 120, '$\\ce{Cu^2+}$', 'blue'),
		...particle('c3', 660, 230, '$\\ce{Cu^2+}$', 'blue'),
		...particle('c4', 490, 305, '$\\ce{Cu^2+}$', 'blue'),
		...particle('s1', 420, 190, '$\\ce{SO4^2-}$', 'muted'),
		...particle('s2', 610, 315, '$\\ce{SO4^2-}$', 'muted'),
		...particle('s3', 700, 120, '$\\ce{SO4^2-}$', 'muted'),
		...particle('s4', 565, 215, '$\\ce{SO4^2-}$', 'muted'),
		e: segment(192, 262, 314, 270, { arrow: 'end', width: 3, tone: 'accent' }),
		eL: text(250, 238, '2 e⁻', { size: 17, tone: 'accent' }),
		eq: text(400, 385, '$\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$', { size: 24, tone: 'result' }),
		note: text(400, 420, 'the sulfate ions don’t change', { size: 16, tone: 'muted' })
	};
}

// ── Step 4: displacement table ──────────────────────────────────────────────
function contestScene(): Entities {
	return {
		tab: table(
			115,
			60,
			[
				['metal', '$\\ce{MgSO4}$', '$\\ce{ZnSO4}$', '$\\ce{FeSO4}$', '$\\ce{CuSO4}$', 'wins'],
				['magnesium', '—', '✓', '✓', '✓', '3'],
				['zinc', '✗', '—', '✓', '✓', '2'],
				['iron', '✗', '✗', '—', '✓', '1'],
				['copper', '✗', '✗', '✗', '—', '0']
			],
			{ colW: [120, 95, 95, 95, 95, 70], rowH: 44, size: 17, highlightCol: 5 }
		),
		key: text(400, 320, '✓ metal pushed out · ✗ nothing happens · — same metal', {
			size: 16,
			tone: 'muted'
		}),
		res: text(400, 370, 'Mg > Zn > Fe > Cu: the same order as the fizz test', {
			size: 20,
			tone: 'result'
		})
	};
}

// ── Steps 5–8: the ladder ───────────────────────────────────────────────────
interface Metal {
	sym: string;
	name: string;
	water: string;
	acid: string;
	ground: string;
	bubbles: number;
}
const METALS: Metal[] = [
	{
		sym: 'K',
		name: 'potassium',
		water: 'violent, melts, lilac flame',
		acid: 'far too dangerous to try',
		ground: 'only in compounds',
		bubbles: 12
	},
	{
		sym: 'Na',
		name: 'sodium',
		water: 'fizzes fast, darts about',
		acid: 'far too dangerous to try',
		ground: 'only in compounds',
		bubbles: 10
	},
	{
		sym: 'Ca',
		name: 'calcium',
		water: 'fizzes steadily',
		acid: 'fizzes fast',
		ground: 'only in compounds',
		bubbles: 6
	},
	{
		sym: 'Mg',
		name: 'magnesium',
		water: 'a few bubbles, very slowly',
		acid: 'fizzes hard',
		ground: 'only in compounds',
		bubbles: 2
	},
	{
		sym: 'Al',
		name: 'aluminium',
		water: 'no reaction (oxide skin)',
		acid: 'fizzes, after a slow start',
		ground: 'only in compounds',
		bubbles: 0
	},
	{
		sym: 'Zn',
		name: 'zinc',
		water: 'no reaction',
		acid: 'fizzes steadily',
		ground: 'only in compounds',
		bubbles: 0
	},
	{
		sym: 'Fe',
		name: 'iron',
		water: 'no reaction (rusts slowly)',
		acid: 'slow bubbles',
		ground: 'almost always in compounds',
		bubbles: 0
	},
	{
		sym: 'Pb',
		name: 'lead',
		water: 'no reaction',
		acid: 'barely any bubbles',
		ground: 'in compounds',
		bubbles: 0
	},
	{
		sym: 'Cu',
		name: 'copper',
		water: 'no reaction',
		acid: 'no reaction',
		ground: 'sometimes as the metal',
		bubbles: 0
	},
	{
		sym: 'Ag',
		name: 'silver',
		water: 'no reaction',
		acid: 'no reaction',
		ground: 'sometimes as the metal',
		bubbles: 0
	},
	{
		sym: 'Au',
		name: 'gold',
		water: 'no reaction',
		acid: 'no reaction',
		ground: 'as nuggets of pure gold',
		bubbles: 0
	}
];
const ORDER = 'K > Na > … > Au';

/** The ladder; `tones` highlights cards by index; `withH` inserts hydrogen after lead. */
function ladder(tones: Record<number, Tone> = {}, withH = false): Entities {
	const out: Entities = {};
	const step = withH ? 27 : 29;
	const top = withH ? 66 : 72;
	const h = withH ? 23 : 25;
	METALS.forEach((m, i) => {
		const slot = withH && i >= 8 ? i + 1 : i;
		out[`m${i}`] = card(130, top + step * slot, `${m.name} (${m.sym})`, {
			w: 190,
			h,
			size: 15,
			...(tones[i] ? { tone: tones[i] } : {})
		});
	});
	if (withH)
		out.hyd = card(130, top + step * 8, 'hydrogen (H)', { w: 190, h, size: 15, tone: 'teal' });
	out.most = text(130, 44, 'most reactive', { size: 15, tone: 'muted' });
	out.least = text(130, 395, 'least reactive', { size: 15, tone: 'muted' });
	return out;
}

function tapScene(id: string) {
	const i = METALS.findIndex((_, k) => `m${k}` === id);
	const m = METALS[i];
	const entities: Entities = {
		...ladder(m ? { [i]: 'blue' } : {}),
		water: glass('beaker', 330, 400, {
			fill: 0.6,
			liquid: 'blue',
			liquidAlpha: 0.2,
			bubbles: m?.bubbles ?? 0,
			phase: 0.5,
			label: 'cold water'
		}),
		facts: m
			? panel(
					405,
					80,
					375,
					[
						`${m.name} (${m.sym})`,
						`Cold water: ${m.water}`,
						`Dilute acid: ${m.acid}`,
						`Found: ${m.ground}`
					],
					{ size: 14, lineH: 40, highlight: 0 }
				)
			: panel(405, 80, 375, ['Tap a metal on the ladder'], { size: 17 })
	};
	return {
		scene: { entities },
		metrics: { order: ORDER, test: 'water and acid', metal: m ? m.name : '?' }
	};
}

type Exp = 'zn-cu' | 'cu-ag' | 'cu-zn';
const EXPS: Record<
	Exp,
	{
		title: string;
		solid: number;
		other: number;
		strip: Tone;
		stripName: string;
		liquid: string;
		coat?: { tone: Tone; label: string };
		result: string;
		eq?: string;
		metal: string;
	}
> = {
	'zn-cu': {
		title: 'Zinc in copper sulfate',
		solid: 5,
		other: 8,
		strip: 'muted',
		stripName: 'zinc strip',
		liquid: PALE_BLUE,
		coat: { tone: 'accent', label: 'copper coating' },
		result: 'Zinc is higher: copper is pushed out',
		eq: '$\\ce{Zn + CuSO4 -> ZnSO4 + Cu}$',
		metal: 'zinc'
	},
	'cu-ag': {
		title: 'Copper in silver nitrate',
		solid: 8,
		other: 9,
		strip: 'accent',
		stripName: 'copper strip',
		liquid: '#6fa8e6',
		coat: { tone: 'muted', label: 'silver crystals' },
		result: 'Copper is higher: silver is pushed out',
		eq: '$\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$',
		metal: 'copper'
	},
	'cu-zn': {
		title: 'Copper in zinc sulfate',
		solid: 8,
		other: 5,
		strip: 'accent',
		stripName: 'copper strip',
		liquid: CLEAR,
		result: 'Copper is lower: no reaction',
		metal: 'copper'
	}
};

function predictScene(k: Exp) {
	const e = EXPS[k];
	const y = (i: number) => 72 + 29 * i;
	const up = e.solid < e.other;
	const entities: Entities = {
		...ladder({ [e.solid]: 'blue', [e.other]: 'given' }),
		cmp: segment(240, y(e.other), 240, y(e.solid), {
			arrow: 'end',
			width: 3,
			tone: up ? 'result' : 'error'
		}),
		expT: text(560, 60, e.title, { size: 20 }),
		bk: glass('beaker', 560, 290, {
			w: 140,
			h: 160,
			fill: 0.6,
			liquid: e.liquid,
			liquidAlpha: 0.5
		}),
		strip: rect(590, 100, 14, 170, { fill: 0.9, width: 2, tone: e.strip }),
		stripL: text(470, 160, e.stripName, { size: 17, anchor: 'end' }),
		res: text(560, 335, e.result, { size: 19, tone: up ? 'result' : 'error' })
	};
	if (e.coat) {
		entities.coat = rect(587, 200, 20, 70, { tone: e.coat.tone, fill: 0.85, width: 2 });
		entities.coatL = text(470, 235, e.coat.label, {
			size: 17,
			anchor: 'end',
			tone: e.coat.tone
		});
	}
	if (e.eq) entities.eq = text(560, 385, e.eq, { size: 22 });
	return {
		scene: { entities },
		metrics: { order: ORDER, test: 'higher displaces lower', metal: e.metal }
	};
}

function hydrogenScene(): Entities {
	return {
		...ladder({}, true),
		acidT: text(555, 95, 'dilute hydrochloric acid', { size: 17, tone: 'muted' }),
		tZn: acidTube(470, 8, GREY, 'zinc', 300),
		tCu: acidTube(640, 0, COPPER, 'copper', 300),
		eq: text(555, 372, '$\\ce{Zn + 2HCl -> ZnCl2 + H2}$', { size: 22, tone: 'result' }),
		no: text(555, 412, '$\\ce{Cu + HCl}$: no reaction', { size: 18, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'reactivity-series',
	title: 'The reactivity series',
	summary:
		'Magnesium fizzes in acid, copper does nothing, and an iron nail turns copper-coloured in a blue solution. One ladder of metals explains all three.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['displacement-reactions', 'acids-and-metals'],
	metrics: [
		{ key: 'order', label: 'Order so far' },
		{ key: 'test', label: 'Evidence' },
		{ key: 'metal', label: 'Metal' }
	],
	goals: [
		{
			text: 'Explain displacement: a more reactive metal pushes a less reactive one out of its compound',
			step: 2
		},
		{ text: 'Describe displacement as atoms giving electrons to ions', step: 3 },
		{
			text: 'Put metals in order from displacement results and use the reactivity series',
			step: 5
		},
		{ text: 'Predict whether a displacement happens, and whether a metal fizzes in acid', step: 7 }
	],
	steps: [
		{
			short: 'Four metals, one acid',
			chapter: 'problem',
			title: 'Why do some metals fizz and others don’t?',
			body: [
				'Drop a small piece of four different metals into four tubes of dilute hydrochloric acid. Magnesium fizzes hard, zinc fizzes steadily, iron gives a few slow bubbles, and copper does nothing at all.',
				'The bubbles are hydrogen gas. Why does each metal behave so differently? And can you put <b>every metal</b> in one order?'
			],
			callout: {
				kind: 'tip',
				text: 'This is safe in a school lab: dilute acid, small pieces of metal, goggles on, and no flames near the hydrogen.'
			},
			changes: [
				'+ four tubes of dilute acid',
				'+ a metal in each, fizzing differently',
				'+ the question'
			],
			metrics: { order: '?', test: '?', metal: '?' },
			scene: {
				entities: {
					acidT: text(400, 120, 'dilute hydrochloric acid', { size: 18, tone: 'muted' }),
					t1: acidTube(160, 12, GREY, 'magnesium'),
					t2: acidTube(320, 7, GREY, 'zinc'),
					t3: acidTube(480, 3, '#6b7280', 'iron'),
					t4: acidTube(640, 0, COPPER, 'copper'),
					q: text(400, 405, 'Why so different? Can you rank every metal?', {
						size: 22,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Iron in blue',
			chapter: 'predict',
			title: 'What happens to an iron nail in copper sulfate?',
			body: [
				'Stand an iron nail in blue copper sulfate solution and leave it for 20 minutes. What will you see?'
			],
			revealBody: [
				'The nail grows a <b>red-brown coat of copper</b>, and the blue solution slowly turns pale green.',
				'Iron has pushed copper out of its compound and taken its place. This is called <b>displacement</b>, and it shows that iron is <b>more reactive</b> than copper.'
			],
			callout: {
				kind: 'concept',
				text: 'Iron + copper sulfate → iron sulfate + copper. One iron atom swaps in for one copper atom.'
			},
			changes: [
				'− the four tubes',
				'+ iron nail in copper sulfate solution',
				'~ (after you answer) copper coats the nail and the solution turns green'
			],
			metrics: { order: '?', test: '?', metal: 'iron' },
			predict: {
				question:
					'An iron nail sits in blue copper sulfate solution for 20 minutes. What do you see?',
				choices: [
					{
						text: 'Nothing: the nail is a solid and the solution is a liquid',
						hint: 'Solids react with solutions all the time: think of a tablet fizzing in water. Here the iron does react.'
					},
					{ text: 'The nail turns red-brown and the blue colour fades', correct: true },
					{
						text: 'The whole nail changes into a copper nail',
						hint: 'A reaction can’t turn one element into another. The copper must come from somewhere else: look at the solution.'
					},
					{
						text: 'Bubbles of gas stream off the nail',
						hint: 'There is no acid here to give off hydrogen. Look for a colour change instead.'
					}
				]
			},
			scene: { entities: nailScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: nailScene(true) },
							metrics: { order: 'Fe > Cu', test: 'displacement', metal: 'iron' }
						}
					: {}
		},
		{
			short: 'Inside the beaker',
			chapter: 'insight',
			title: 'Iron atoms give electrons to copper ions',
			body: [
				'Zoom in on the nail. The solution is full of copper ions, $\\ce{Cu^2+}$: copper atoms that have lost two electrons. An iron atom on the nail hands <b>two electrons</b> to a copper ion.',
				'The copper ion becomes a copper atom and sticks to the nail. The iron atom becomes an iron ion, $\\ce{Fe^2+}$, and drifts into the water, which turns green. A more reactive metal is one that gives away its electrons more easily.'
			],
			callout: {
				kind: 'warn',
				text: 'The iron does not turn into copper. Every copper atom on the nail was already in the solution, as a copper ion. The sulfate ions take no part: they stay in the water.'
			},
			changes: [
				'− beaker',
				'+ zoomed-in nail surface and solution',
				'+ two electrons passing from iron to a copper ion'
			],
			metrics: { order: 'Fe > Cu', test: 'displacement', metal: 'iron' },
			scene: { entities: zoomScene() }
		},
		{
			short: 'Who beats whom',
			chapter: 'derive',
			title: 'Displacement contests put metals in order',
			body: [
				'Put each metal into each solution. A tick means the metal pushed the other metal out. A metal can only displace a metal that is <b>less reactive</b> than itself, so the ticks can only fall one way.',
				'Count the wins: magnesium 3, zinc 2, iron 1, copper 0. That is exactly the order of the fizzing in acid. Two quite different experiments give <b>the same ranking</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Copper in magnesium sulfate: nothing happens. A metal never displaces a more reactive one.'
			},
			changes: ['− zoomed-in view', '+ table of 12 displacement contests', '+ wins and the order'],
			metrics: { order: 'Mg > Zn > Fe > Cu', test: 'displacement and acid', metal: '?' },
			scene: { entities: contestScene() }
		},
		{
			short: 'The full series',
			chapter: 'explore',
			title: 'Tap a metal to see how it behaves',
			body: [
				'Here are 11 common metals in order, most reactive at the top. Tap one to see what it does in cold water and in dilute acid.',
				'The higher a metal sits, the <b>more eagerly it reacts</b>, and the harder it is to find as a pure metal in the ground. Gold, at the bottom, turns up as shiny nuggets.'
			],
			callout: {
				kind: 'tip',
				text: 'Potassium and sodium are only ever shown by a teacher: a piece the size of a rice grain, a big trough of water and a safety screen. They are never put in acid.'
			},
			changes: [
				'− table',
				'+ the reactivity series as a ladder of 11 metals',
				'+ beaker and facts for the tapped metal'
			],
			metrics: tapScene('').metrics,
			interact: {
				kind: 'tap',
				key: 'metal',
				label: 'Tap a metal on the ladder',
				mode: 'one',
				targets: METALS.map((_, i) => `m${i}`)
			},
			scene: tapScene('').scene,
			live: (v) => tapScene(String(v.metal ?? ''))
		},
		{
			short: 'Will it happen?',
			chapter: 'technique',
			title: 'Use the series to predict a displacement',
			body: [
				'To predict a displacement, find both metals on the ladder. If the <b>solid metal is higher</b> than the metal in the solution, it pushes that metal out. If it is lower, nothing happens.',
				'Switch between the three experiments and check each one against the ladder.'
			],
			callout: { kind: 'tip', text: 'Higher displaces lower, never the other way round.' },
			changes: [
				'− beaker of water and facts panel',
				'+ switch: three experiments',
				'~ the two metals light up on the ladder'
			],
			metrics: predictScene('zn-cu').metrics,
			interact: {
				kind: 'toggle',
				key: 'exp',
				label: 'Experiment',
				value: 'zn-cu',
				options: [
					{ value: 'zn-cu', label: 'Zn in CuSO₄' },
					{ value: 'cu-ag', label: 'Cu in AgNO₃' },
					{ value: 'cu-zn', label: 'Cu in ZnSO₄' }
				]
			},
			scene: predictScene('zn-cu').scene,
			live: (v) => {
				const k = String(v.exp);
				return predictScene(k === 'cu-ag' || k === 'cu-zn' ? k : 'zn-cu');
			}
		},
		{
			short: 'Where hydrogen fits',
			chapter: 'insight',
			title: 'Metals above hydrogen fizz in acid',
			body: [
				'Acids contain hydrogen ions. A metal fizzes in acid when it can displace that hydrogen. So chemists put <b>hydrogen</b> in the series too, as a marker.',
				'Every metal above hydrogen gives off hydrogen gas with dilute acid. Copper, silver and gold sit below it, so they never fizz. That explains the silent copper tube in the very first step.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen is a non-metal gas. It sits in the series only as a yardstick for the acid test.'
			},
			changes: [
				'+ hydrogen marker between lead and copper',
				'+ zinc and copper in acid',
				'+ the zinc equation'
			],
			metrics: { order: '… Pb > H > Cu …', test: 'acid', metal: 'zinc and copper' },
			scene: { entities: hydrogenScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Metals can be ranked by how eagerly they react: the <b>reactivity series</b>.</li><li>K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au: most reactive first.</li><li>A more reactive metal <b>displaces</b> a less reactive one from its compound: $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$.</li><li>In displacement, atoms of the more reactive metal give electrons to ions of the other metal.</li><li>Metals above hydrogen fizz in dilute acid and give hydrogen gas; metals below it don’t.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the series also tells you how hard it is to get each metal out of its rock.'
			},
			changes: ['− the acid tubes', '+ the rules in one panel'],
			metrics: { order: ORDER, test: 'displacement and acid', metal: 'all 11' },
			scene: {
				entities: {
					...ladder({}, true),
					rules: panel(
						300,
						100,
						470,
						[
							'Higher metals react more eagerly',
							'Higher displaces lower from a compound',
							'Above hydrogen: fizzes in dilute acid',
							'Low metals are found as pure metal'
						],
						{ title: 'The reactivity series', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A strip of zinc is left in blue copper sulfate solution. What happens?',
			choices: [
				{ text: 'Nothing: zinc is less reactive than copper' },
				{ text: 'The zinc gets a red-brown coat of copper and the blue fades', correct: true },
				{ text: 'The copper turns into zinc' },
				{ text: 'Hydrogen gas fizzes off' }
			],
			explain:
				'Zinc is above copper in the series, so it displaces copper: $\\ce{Zn + CuSO4 -> ZnSO4 + Cu}$.'
		},
		{
			kind: 'choice',
			question: 'Which metal could displace iron from iron sulfate solution?',
			choices: [
				{ text: 'Copper' },
				{ text: 'Lead' },
				{ text: 'Zinc', correct: true },
				{ text: 'Silver' }
			],
			explain:
				'Only a metal above iron in the series can push iron out. Zinc is above iron; the other three are below it.'
		}
	]
};

export default lesson;
