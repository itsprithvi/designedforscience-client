import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/05-fats-and-soaps.md
 * No fat or soap entity in the kits: a triglyceride is a `rect` glycerol
 * block, `counter` ester links and zigzag open `polygon` tails (drawn shorter
 * than 17 carbons); a tail bends by 35° at each C=C (same point count, so the
 * toggle tweens). A soap molecule is a `counter` head ("−") and a `segment`
 * tail; 12 of them gather on a `circle` oil droplet into a micelle.
 *
 * Numbers (C 12.0, H 1.0, O 16.0, Na 23.0): glycerol 92, stearic acid 284,
 * tristearin C57H110O6 890, NaOH 40, sodium stearate 306; 890 + 120 = 92 + 918;
 * 445 g → 0.500 mol → 1.50 mol NaOH = 60 g → 459 g soap + 46 g glycerol.
 */

type Entities = Record<string, Entity>;

/** Zigzag tail points from (x0, y0): n segments of length `step`, bending by `bend`° at each index in `kinks`. */
function tailPts(
	x0: number,
	y0: number,
	n: number,
	step: number,
	kinks: number[] = [],
	bend: number | number[] = 30,
	dir = 0
): number[] {
	const pts: number[] = [x0, y0];
	let a = (dir * Math.PI) / 180;
	let x = x0;
	let y = y0;
	for (let i = 0; i < n; i++) {
		const k = kinks.indexOf(i);
		if (k >= 0) a += ((Array.isArray(bend) ? (bend[k] ?? 0) : bend) * Math.PI) / 180;
		const zig = (i % 2 === 0 ? -1 : 1) * 0.5;
		const ux = Math.cos(a);
		const uy = Math.sin(a);
		x += step * ux;
		y += step * uy;
		pts.push(x - uy * zig * 14, y + ux * zig * 14);
	}
	return pts;
}

const tail = (pts: number[]) => polygon(pts, { open: true, width: 3 });

// ── The fat molecule ───────────────────────────────────────────────────────
const TAIL_Y = [110, 170, 230];
function fat(split: boolean): Entities {
	const out: Entities = {
		head: rect(52, 80, 84, 180, { tone: 'teal', fill: 0.3 }),
		headL: text(95, 170, 'glycerol', { size: 15 })
	};
	TAIL_Y.forEach((y, i) => {
		const x = split ? 230 : 152;
		out[`e${i}`] = counter(x, y, {
			r: 10,
			tone: split ? 'blue' : 'accent',
			...(split ? { text: '−' } : {})
		});
		out[`t${i}`] = tail(tailPts(x + 12, y, 11, split ? 22 : 24));
		if (split) out[`na${i}`] = text(200, y + 4, '$\\ce{Na+}$', { size: 15, tone: 'blue' });
	});
	return out;
}

// ── Packed tails ───────────────────────────────────────────────────────────
type Acid = 'stearic' | 'oleic' | 'linoleic';
const ACIDS: Record<Acid, [string, number, string, string, number[]]> = {
	stearic: ['stearic acid', 0, '69 °C', 'ghee, butter', []],
	oleic: ['oleic acid', 1, '13 °C', 'olive, groundnut oil', [7]],
	linoleic: ['linoleic acid', 2, 'below 0 °C', 'sunflower oil', [5, 10]]
};
/** Straight tails pack tightly; bent ones need more room. */
const TIGHT_Y = [130, 172, 214, 256];
const LOOSE_Y = [95, 165, 235, 305];

function stackScene(acid: Acid) {
	const [name, cc, mp, where, kinks] = ACIDS[acid];
	const out: Entities = { box: rect(50, 55, 400, 350, { tone: 'muted', fill: 0.04 }) };
	(kinks.length ? LOOSE_Y : TIGHT_Y).forEach((y, i) => {
		const pts = tailPts(75, y, 15, 22, kinks, acid === 'linoleic' ? [30, -30] : 30);
		out[`k${i}`] = tail(pts);
		kinks.forEach((k, j) => {
			out[`cc${i}_${j}`] = circle(pts[2 * k]!, pts[2 * k + 1]!, 6, {
				tone: 'accent',
				filled: true
			});
		});
	});
	out.info = panel(
		480,
		100,
		290,
		[`18 carbons, ${cc} C=C`, `melts at ${mp}`, `found in: ${where}`],
		{
			title: name,
			size: 17,
			highlight: 1
		}
	);
	return { scene: { entities: out }, metrics: { cc, mp, naoh: '?', soap: '?' } };
}

// ── Jars ───────────────────────────────────────────────────────────────────
function jars(revealed: boolean): Entities {
	const out: Entities = {
		ghee: glass('jar', 220, 250, {
			w: 90,
			h: 140,
			solid: 0.6,
			solidColor: '#f1dc8a',
			text: 'ghee'
		}),
		oil: glass('jar', 520, 250, {
			w: 90,
			h: 140,
			fill: 0.6,
			liquid: '#e8c547',
			liquidAlpha: 0.55,
			text: 'oil'
		}),
		gL: text(220, 275, 'ghee: solid at 25 °C', { size: 16 }),
		oL: text(520, 275, 'groundnut oil: liquid at 25 °C', { size: 16 })
	};
	if (revealed)
		[0, 1, 2, 3].forEach((i) => {
			out[`zg${i}`] = tail(tailPts(150, 315 + i * 18, 9, 16));
			out[`zo${i}`] = tail(tailPts(455, 305 + i * 26, 9, 16, [4]));
		});
	if (!revealed) out.q = text(370, 360, '?', { size: 48, tone: 'unknown' });
	return out;
}

// ── Saponification ─────────────────────────────────────────────────────────
const SAPON = '$\\ce{(C17H35COO)3C3H5 + 3NaOH -> C3H5(OH)3 + 3C17H35COONa}$';

function calcScene(revealed: boolean): Entities {
	return {
		eq: text(400, 55, SAPON, { size: 18, w: 760 }),
		melt: glass('beaker', 180, 330, {
			w: 130,
			h: 140,
			fill: 0.5,
			liquid: '#e8c547',
			liquidAlpha: 0.5
		}),
		meltL: text(180, 360, '445 g tristearin', { size: 17 }),
		work: panel(
			340,
			110,
			430,
			[
				'moles of fat: $445 \\div 890 = 0.500$ mol',
				'NaOH: $3 \\times 0.500 = 1.50$ mol',
				revealed ? 'mass of NaOH: $1.50 \\times 40 = 60$ g' : 'mass of NaOH: $1.50 \\times 40 =$ ?',
				...(revealed
					? ['soap: $1.50 \\times 306 = 459$ g', 'glycerol: $0.500 \\times 92 = 46$ g']
					: [])
			],
			{ size: 17, highlight: 2 }
		)
	};
}

// ── Micelle ────────────────────────────────────────────────────────────────
const ORDER = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];
function micelle(cx: number, cy: number, k: number): Entities {
	const on = new Set(ORDER.slice(0, k));
	const out: Entities = { drop: circle(cx, cy, 70, { tone: 'given', filled: true }) };
	for (let i = 0; i < 12; i++) {
		let hx: number;
		let hy: number;
		let tx: number;
		let ty: number;
		if (on.has(i)) {
			const a = (i * 30 * Math.PI) / 180;
			hx = cx + 100 * Math.cos(a);
			hy = cy + 100 * Math.sin(a);
			tx = cx + 55 * Math.cos(a);
			ty = cy + 55 * Math.sin(a);
		} else {
			const a = ((i * 30 + 15) * Math.PI) / 180;
			const t = a + Math.PI / 2 + (i % 3) * 0.6;
			hx = cx + 172 * Math.cos(a);
			hy = cy + 168 * Math.sin(a);
			tx = hx + 50 * Math.cos(t);
			ty = hy + 50 * Math.sin(t);
		}
		const len = Math.hypot(tx - hx, ty - hy);
		out[`st${i}`] = segment(hx + ((tx - hx) * 10) / len, hy + ((ty - hy) * 10) / len, tx, ty, {
			width: 3
		});
		out[`sh${i}`] = counter(hx, hy, { r: 10, tone: 'blue', text: '−' });
	}
	if (k === 12) out.mic = text(cx, cy, 'micelle', { size: 18 });
	return out;
}

function soapScene(k: number) {
	return {
		scene: {
			entities: {
				...micelle(260, 230, k),
				parts: panel(
					465,
					90,
					310,
					[
						'head: $\\ce{-COO-}$, loves water',
						'tail: hydrocarbon, loves oil',
						`on the droplet: ${k} of 12`,
						...(k === 12 ? ['drops repel and wash away'] : [])
					],
					{ size: 17, highlight: 2 }
				)
			}
		}
	};
}

const DONE = { cc: 0, mp: '?', naoh: '60 g', soap: '459 g' };

const RECAP = [
	'Fat = glycerol + 3 fatty acids (triester)',
	'Saturated: straight, packs, solid',
	'Unsaturated C=C: bent, liquid',
	'Fat + 3NaOH → glycerol + 3 soap',
	'Soap: water-loving head, oily tail'
];

const lesson: LessonInput = {
	id: 'fats-and-soaps',
	title: 'Fats, soaps and detergents',
	summary:
		'Water alone slides off an oily plate, yet a drop of soap lifts the oil away. Fats are esters, soap is what you get when you split them, and its two-faced molecules do the cleaning.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['esters', 'intermolecular-forces'],
	metrics: [
		{ key: 'cc', label: 'C=C per tail' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'naoh', label: 'NaOH needed' },
		{ key: 'soap', label: 'Soap made' }
	],
	goals: [
		{ text: 'Describe a fat as a triester of glycerol and three fatty acids', step: 2 },
		{ text: 'Explain why saturated fats are solid and unsaturated oils liquid', step: 4 },
		{ text: 'Write and balance the saponification equation', step: 5 },
		{ text: 'Calculate the alkali needed and the soap made from a mass of fat', step: 6 },
		{ text: 'Explain how soap removes oil, and why detergents work in hard water', step: 8 }
	],
	steps: [
		{
			short: 'Oil won’t wash',
			chapter: 'problem',
			title: 'Why does oil need soap?',
			body: [
				'Pour cooking oil into water and stir. As soon as you stop, the oil floats back up into its own layer. Water alone cannot carry oil away, which is why rinsing an oily plate does so little.',
				'Add a squirt of soap and shake: the mixture turns <b>milky</b>, with the oil spread through it as tiny droplets. <b>What is oil made of, and what does soap do to it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Oil and water do not mix because water molecules hold each other with hydrogen bonds, and oil molecules cannot join in. The oil is pushed out into its own layer.'
			},
			changes: ['+ water and oil in two layers', '+ water, oil and soap, milky', '+ question'],
			metrics: { cc: '?', mp: '?', naoh: '?', soap: '?' },
			scene: {
				entities: {
					b1: glass('beaker', 220, 330, {
						w: 140,
						h: 150,
						fill: 0.45,
						liquid: '#7fb3e6',
						liquidAlpha: 0.45
					}),
					oilLayer: rect(156, 242, 128, 22, { tone: 'given', fill: 0.6, width: 1 }),
					b2: glass('beaker', 520, 330, {
						w: 140,
						h: 150,
						fill: 0.6,
						liquid: '#e9e2c8',
						liquidAlpha: 0.85
					}),
					l1: text(220, 355, 'water + oil', { size: 17 }),
					l2: text(520, 355, 'water + oil + soap, shaken', { size: 17 }),
					r1: text(220, 385, 'oil floats apart', { size: 15, tone: 'muted' }),
					r2: text(520, 385, 'oil spreads through', { size: 15, tone: 'muted' }),
					q: text(710, 250, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Inside a fat',
			chapter: 'explore',
			title: 'A fat is an ester with three tails',
			body: [
				'Fats and oils are <b>triglycerides</b>. Each molecule is built from <b>glycerol</b>, a small alcohol with three –OH groups, and three <b>fatty acids</b>: long-chain carboxylic acids such as stearic acid, $\\ce{C17H35COOH}$.',
				'Each –OH of glycerol forms an <b>ester</b> with the –COOH of one fatty acid, releasing a water. The result is a molecule with a small head and three long hydrocarbon tails.'
			],
			callout: {
				kind: 'insight',
				text: 'This is the ester reaction from the esters lesson, done three times on one alcohol. Three fatty acids join, so three waters leave: $\\ce{C3H8O3}$ + 3 $\\ce{C18H36O2}$ − 3 $\\ce{H2O}$ = $\\ce{C57H110O6}$.'
			},
			changes: ['− beakers', '+ a fat molecule: glycerol head, three tails', '+ panel'],
			metrics: { cc: 0, mp: '?', naoh: '?', soap: '?' },
			scene: {
				entities: {
					...fat(false),
					eL: text(152, 290, 'ester link', { size: 15, tone: 'accent' }),
					tL: text(320, 290, 'fatty-acid tail', { size: 15, tone: 'muted' }),
					info: panel(
						450,
						80,
						320,
						[
							'glycerol $\\ce{C3H8O3}$: 3 –OH',
							'+ 3 fatty acids, $\\ce{C17H35COOH}$',
							'→ fat + $\\ce{3H2O}$',
							'tristearin $\\ce{C57H110O6}$',
							'$M_r = 890$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Ghee or oil',
			chapter: 'predict',
			title: 'Why is ghee solid but groundnut oil runny?',
			body: [
				'Ghee and groundnut oil are both triglycerides, with molecules of similar size. On a 25 °C day, ghee is a soft solid and groundnut oil is a liquid.',
				'Why is ghee solid?'
			],
			revealBody: [
				'<b>Its tails are straighter and pack closer.</b> Most fats in ghee are <b>saturated</b>: their tails have only C–C single bonds and lie straight. Straight tails line up side by side, touching along their whole length, so the London forces between them add up.',
				'Groundnut oil is mostly <b>unsaturated</b>: its tails contain C=C double bonds, which put a fixed bend in the chain. Bent tails cannot pack neatly, the forces are weaker, and the oil melts below room temperature.'
			],
			callout: {
				kind: 'concept',
				text: '“Saturated” means saturated with hydrogen: no C=C bonds, so every carbon holds as many H atoms as it can.'
			},
			changes: [
				'− fat molecule and panel',
				'+ a jar of ghee and a jar of oil',
				'~ (after you answer) zoomed views of the tails'
			],
			metrics: { cc: '?', mp: '?', naoh: '?', soap: '?' },
			predict: {
				question: 'Ghee is solid at 25 °C because…',
				choices: [
					{
						text: 'its molecules are much heavier than oil molecules',
						hint: 'Fats in ghee and groundnut oil have similar sizes, about 50 to 57 carbon atoms. Size is not the difference.'
					},
					{
						text: 'its straight, saturated tails pack closely, so London forces are stronger',
						correct: true
					},
					{
						text: 'it contains water that freezes',
						hint: 'Ghee is almost pure fat: the water in butter is boiled off to make it. And water freezes at 0 °C, not 25 °C.'
					},
					{
						text: 'its molecules form hydrogen bonds with each other',
						hint: 'Fat molecules have no O–H or N–H groups, so they cannot hydrogen-bond to each other. Only London forces hold them.'
					}
				]
			},
			scene: { entities: jars(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: jars(true) } } : {})
		},
		{
			short: 'Straight or bent',
			chapter: 'explore',
			title: 'One double bond, one bend',
			body: [
				'Switch between three fatty acids, each with 18 carbon atoms. Stearic acid has no C=C bonds: its tails stack like pencils in a box. Oleic acid has one C=C in the middle, and the bend makes the stack untidy. Linoleic acid has two bends.',
				'The melting point falls each time: <b>69 °C, then 13 °C, then below 0 °C</b>. Fewer contacts between tails means weaker London forces, so less energy is needed to melt them.'
			],
			callout: {
				kind: 'tip',
				text: 'Vanaspati is made by adding hydrogen across the C=C bonds of vegetable oil, with a nickel catalyst. The straightened tails pack better, and the liquid oil becomes a solid fat.'
			},
			changes: ['− jars', '+ stacked fatty-acid tails', '~ tails switch shape (toggle)', '+ panel'],
			metrics: stackScene('stearic').metrics,
			interact: {
				kind: 'toggle',
				key: 'acid',
				label: 'Fatty acid',
				value: 'stearic',
				options: [
					{ value: 'stearic', label: 'stearic' },
					{ value: 'oleic', label: 'oleic' },
					{ value: 'linoleic', label: 'linoleic' }
				]
			},
			scene: stackScene('stearic').scene,
			live: (v) => stackScene(String(v.acid) as Acid)
		},
		{
			short: 'Making soap',
			chapter: 'derive',
			title: 'Split a fat with alkali: soap',
			body: [
				'Boil a fat with sodium hydroxide solution and the three ester links are split: <b>alkaline hydrolysis</b> of an ester, which for fats is called <b>saponification</b> (“soap-making”). Out come glycerol and three molecules of the sodium salt of the fatty acid.',
				'That salt is <b>soap</b>. Check the equation: each side has 57 C, 113 H, 9 O and 3 Na, and the masses agree, $890 + 120 = 92 + 918 = 1010$.'
			],
			callout: {
				kind: 'tip',
				text: 'Sodium hydroxide (caustic soda) is corrosive. Soap factories handle it in closed tanks; in a school lab it is used only in small amounts, with goggles and gloves. Glycerol, the other product, goes into creams and medicines.'
			},
			changes: [
				'− tails and panel',
				'+ saponification equation',
				'~ the fat’s tails split off as soap',
				'+ mass panel'
			],
			metrics: { cc: 0, mp: '?', naoh: '3 mol per mol of fat', soap: '3 mol per mol of fat' },
			scene: {
				entities: {
					eq: text(400, 55, SAPON, { size: 18, w: 760 }),
					...fat(true),
					sL: text(360, 290, 'soap: sodium stearate', { size: 16, tone: 'blue' }),
					mass: panel(
						500,
						120,
						270,
						[
							'left: 890 + 3 × 40 = 1010',
							'right: 92 + 3 × 306 = 1010',
							'atoms: C57 H113 O9 Na3 each side'
						],
						{ size: 15, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'How much NaOH?',
			chapter: 'technique',
			title: 'How much alkali for 445 g of fat?',
			body: [
				'A soap maker has 445 g of tristearin ($M_r$ 890). Each mole of fat reacts with 3 moles of NaOH ($M_r$ 40). What mass of sodium hydroxide is needed?'
			],
			revealBody: [
				'<b>60 g.</b> 445 g is half a mole of fat, which needs $3 \\times 0.500 = 1.50$ mol of NaOH: $1.50 \\times 40 = 60$ g. It makes 1.50 mol of soap, 459 g, and 46 g of glycerol. Mass is conserved: $445 + 60 = 46 + 459 = 505$ g.'
			],
			callout: {
				kind: 'tip',
				text: 'Always go through moles: mass → moles of fat → moles of NaOH (× 3, from the equation) → mass of NaOH.'
			},
			changes: [
				'− the fat molecule',
				'+ beaker of fat',
				'+ working panel',
				'~ (after you answer) the answer and the products fill in'
			],
			metrics: { cc: 0, mp: '?', naoh: '?', soap: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mass of NaOH: … g',
				answer: 60,
				tolerance: 0.5,
				hints: [
					{ values: [20], text: 'That is for 0.5 mol of NaOH. Each fat molecule needs 3 NaOH.' },
					{ values: [40], text: 'That is one mole of NaOH. You need 1.50 mol.' },
					{
						values: [120],
						text: 'That would be for 1 mol of fat, 890 g. You have 445 g, half a mole.'
					}
				],
				otherHint: 'Find the moles of fat (445 ÷ 890), multiply by 3, then by 40.'
			},
			scene: { entities: calcScene(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: calcScene(true) }, metrics: DONE } : {}
		},
		{
			short: 'Soap meets oil',
			chapter: 'explore',
			title: 'How soap lifts oil',
			body: [
				'A soap anion has two ends. The ionic head, $\\ce{-COO-}$, is attracted to water molecules: it is <b>hydrophilic</b> (“water-loving”). The long hydrocarbon tail mixes with oil but not water: it is <b>hydrophobic</b> (“water-fearing”).',
				'Drag the slider to add soap. The tails bury themselves in the oil; the heads stay in the water. A droplet wrapped in heads is a <b>micelle</b>. Its surface is negatively charged, so droplets repel each other instead of joining up, and rinsing water carries them away.'
			],
			callout: {
				kind: 'warn',
				text: 'Soap does not dissolve oil or destroy it. Each oil droplet is unchanged inside; soap only wraps it so that water can carry it. That is also why soap water looks milky: it is full of tiny wrapped droplets.'
			},
			changes: [
				'− equation, beaker and panel',
				'+ an oil droplet in water',
				'+ soap molecules that gather on it (slider)',
				'+ panel'
			],
			metrics: DONE,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'Soap molecules on the droplet', min: 0, max: 12, step: 1, value: 6 }
				]
			},
			scene: soapScene(6).scene,
			live: (v) => soapScene(Number(v.k))
		},
		{
			short: 'Hard water',
			chapter: 'insight',
			title: 'Hard water, scum and detergents',
			body: [
				'Water from many wells and borewells is <b>hard</b>: it contains dissolved $\\ce{Ca^2+}$ and $\\ce{Mg^2+}$ ions. These ions join with soap anions to form an insoluble calcium or magnesium salt, the grey <b>scum</b> on a bucket. Soap is wasted until all those ions are used up.',
				'<b>Detergents</b> have the same long tail but a different head, usually a sulfonate, $\\ce{-SO3-}$. Their calcium and magnesium salts dissolve, so detergents lather and clean even in hard water.'
			],
			callout: {
				kind: 'insight',
				text: 'Hard water is not dirty: it is clean water that has flowed through rocks such as limestone and picked up calcium ions. Boiling removes some kinds of hardness, which is why kettles fur up with a white layer.'
			},
			changes: [
				'− droplet and soap',
				'+ soap and detergent in hard water',
				'+ scum equation',
				'+ head comparison'
			],
			metrics: DONE,
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$', {
						size: 20,
						w: 700
					}),
					hw1: glass('beaker', 180, 300, {
						w: 130,
						h: 140,
						fill: 0.6,
						liquid: '#b9d3ea',
						liquidAlpha: 0.5,
						solid: 0.12,
						solidColor: '#8f959c'
					}),
					hw2: glass('beaker', 440, 300, {
						w: 130,
						h: 140,
						fill: 0.6,
						liquid: '#b9d3ea',
						liquidAlpha: 0.5,
						bubbles: 12
					}),
					hw1L: text(180, 325, 'soap + hard water', { size: 16 }),
					hw1R: text(180, 352, 'scum, no lather', { size: 15, tone: 'muted' }),
					hw2L: text(440, 325, 'detergent + hard water', { size: 16 }),
					hw2R: text(440, 352, 'lather', { size: 15, tone: 'muted' }),
					h1: text(670, 150, 'soap head: $\\ce{-COO-}$', { size: 16 }),
					h2: text(670, 178, 'calcium salt: insoluble', { size: 15, tone: 'error' }),
					h3: text(670, 240, 'detergent head: $\\ce{-SO3-}$', { size: 16 }),
					h4: text(670, 268, 'calcium salt: soluble', { size: 15, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Fats and oils are <b>triglycerides</b>: esters of glycerol with three fatty acids. Tristearin, $\\ce{C57H110O6}$, has $M_r = 890$.</li><li><b>Saturated</b> tails are straight and pack closely, so fats like ghee are solid. Each C=C in an <b>unsaturated</b> tail adds a bend, so oils are liquid.</li><li><b>Saponification</b>: fat + 3NaOH → glycerol + 3 soap, the alkaline hydrolysis of an ester.</li><li>Calculations go through moles: 445 g of tristearin needs 60 g of NaOH and makes 459 g of soap.</li><li>A soap anion has a <b>hydrophilic</b> head and a <b>hydrophobic</b> tail; micelles carry oil into water.</li><li>Hard-water ions turn soap into scum; <b>detergents</b> with $\\ce{-SO3-}$ heads do not.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: mass spectrometry, a way to weigh single molecules and find out what they are.'
			},
			changes: ['− beakers', '+ a micelle', '+ recap card'],
			metrics: { cc: 0, mp: '69 °C', naoh: '60 g', soap: '459 g' },
			scene: {
				entities: {
					...micelle(210, 230, 12),
					rules: panel(400, 60, 370, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Tristearin ($M_r$ 890) is boiled with excess sodium hydroxide. What mass of glycerol ($M_r$ 92) comes from 178 g of fat?',
			answer: 18.4,
			tolerance: 0.05,
			unit: 'g',
			explain:
				'$178 \\div 890 = 0.200$ mol of fat. Each mole gives one mole of glycerol: $0.200 \\times 92 = 18.4$ g.'
		},
		{
			kind: 'choice',
			question: 'Soap makes grey scum and little lather in hard water. Why?',
			choices: [
				{ text: 'Hard water is too cold for soap to dissolve' },
				{ text: 'Hard water is acidic and turns soap back into fat' },
				{ text: 'Hard water contains oil that uses up the soap' },
				{
					text: '$\\ce{Ca^2+}$ and $\\ce{Mg^2+}$ ions form insoluble salts with soap anions',
					correct: true
				}
			],
			explain:
				'The calcium and magnesium salts of soap don’t dissolve, so the soap is wasted as scum until those ions are used up.'
		},
		{
			kind: 'choice',
			question: 'In a micelle, which part of each soap anion sits inside the oil droplet?',
			choices: [
				{ text: 'the hydrocarbon tail', correct: true },
				{ text: 'the $\\ce{-COO-}$ head' },
				{ text: 'the sodium ion' },
				{ text: 'the whole anion, head first' }
			],
			explain:
				'The hydrophobic tail mixes with oil; the charged hydrophilic head stays out in the water.'
		}
	]
};

export default lesson;
