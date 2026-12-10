import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/rusty-gate.md
 * No kit entity for a gate: two posts, two rails and five bars are rects
 * (tone `muted`), with rust patches as `accent` rects whose fill follows how
 * much has rusted. Atoms are outlined circles with text, as in the rusting
 * lesson. Mass bars: 300 scene units per kg.
 *
 * Numbers (python3, kit masses Fe 55.8, O 16.0): 4Fe + 3O2 → 2Fe2O3,
 * 4 × 55.8 = 223.2 and 6 × 16.0 = 96.0 make 319.2. Iron oxide is
 * 223.2 ÷ 319.2 = 69.9 % iron, so 1.00 kg of iron → 1.00 ÷ 0.699 = 1.43 kg
 * of dry rust, 0.43 kg of it oxygen from the air. Slider (part rusted):
 * 25 % → 1.11 kg in all, 50 % → 1.22 kg, 75 % → 1.32 kg, 100 % → 1.43 kg.
 */

type Entities = Record<string, Entity>;

const FE = 55.8;
const O = 16.0;
const RATIO = (2 * FE + 3 * O) / (2 * FE); // 1.430
const f2 = (x: number) => x.toFixed(2);

// ── The gate ────────────────────────────────────────────────────────────────
/** A gate from x0 to x0 + 280, y 100–360; `rust` 0–1; `paint` draws it teal. */
function gate(x0: number, rust: number, paint = false): Entities {
	const tone: Tone = paint ? 'teal' : 'muted';
	const out: Entities = {
		postL: rect(x0, 90, 22, 280, { tone, fill: 0.7, width: 2 }),
		postR: rect(x0 + 258, 90, 22, 280, { tone, fill: 0.7, width: 2 }),
		railT: rect(x0 + 22, 120, 236, 14, { tone, fill: 0.6, width: 2 }),
		railB: rect(x0 + 22, 320, 236, 14, { tone, fill: 0.6, width: 2 })
	};
	for (let i = 0; i < 5; i++)
		out[`bar${i}`] = rect(x0 + 52 + 44 * i, 134, 10, 186, { tone, fill: 0.6, width: 1.5 });
	// Rust patches: on the bottom rail, the posts and two bars.
	const patches: [number, number, number, number][] = paint
		? [[x0 + 140, 240, 14, 26]]
		: [
				[x0 + 40, 322, 70, 10],
				[x0 + 160, 322, 80, 10],
				[x0 + 2, 300, 18, 50],
				[x0 + 260, 250, 18, 60],
				[x0 + 52, 230, 10, 50],
				[x0 + 184, 180, 10, 70]
			];
	patches.forEach(([x, y, w, h], i) => {
		out[`r${i}`] = rect(x, y, w, h, { tone: 'accent', fill: paint ? 0.9 : 0.9 * rust, width: 0 });
	});
	return out;
}

// ── Mass bars ───────────────────────────────────────────────────────────────
const G = 300; // scene units per kg
const BX = 60;

function bars(part: number) {
	const iron = 1 - part;
	const rust = part * RATIO;
	const total = iron + rust;
	return {
		scene: {
			entities: {
				startL: text(BX, 95, 'at the start: 1.00 kg of iron', { size: 17, anchor: 'start' }),
				start: rect(BX, 115, G, 44, { tone: 'muted', fill: 0.6, width: 2 }),
				nowL: text(BX, 215, `now: ${f2(total)} kg in all`, { size: 17, anchor: 'start' }),
				iron: rect(BX, 235, iron * G, 44, { tone: 'muted', fill: 0.6, width: 2 }),
				rust: rect(BX + iron * G, 235, rust * G, 44, { tone: 'accent', fill: 0.75, width: 2 }),
				mark: segment(BX + G, 175, BX + G, 300, { width: 2, dashed: true, tone: 'ink' }),
				markL: text(BX + G, 318, '1.00 kg', { size: 15, bold: false }),
				extra: text(BX, 380, 'Everything past 1.00 kg is oxygen from the air', {
					size: 17,
					anchor: 'start',
					tone: 'accent',
					w: 440
				}),
				facts: panel(
					520,
					90,
					260,
					[
						`Rusted: ${Math.round(part * 100)} %`,
						`Iron left: ${f2(iron)} kg`,
						`Rust: ${f2(rust)} kg`,
						`Total: ${f2(total)} kg`
					],
					{ title: 'The iron', size: 18, highlight: 3 }
				)
			}
		},
		metrics: { iron: `${f2(iron)} kg`, rust: `${f2(rust)} kg`, total: `${f2(total)} kg` }
	};
}

// ── Step 2: before and after bars ───────────────────────────────────────────
function guess(revealed: boolean): Entities {
	const out: Entities = {
		ironL: text(BX, 115, 'iron: 1.00 kg', { size: 18, anchor: 'start' }),
		iron: rect(BX, 135, G, 44, { tone: 'muted', fill: 0.6, width: 2 }),
		rustL: text(BX, 245, revealed ? 'rust: 1.43 kg' : 'rust: ? kg', {
			size: 18,
			anchor: 'start',
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.r1 = rect(BX, 265, G, 44, { tone: 'muted', fill: 0.35, width: 2 });
		out.r2 = rect(BX + G, 265, (RATIO - 1) * G, 44, { tone: 'accent', fill: 0.75, width: 2 });
		out.r1L = text(BX + G / 2, 335, 'the same iron atoms', { size: 16, bold: false });
		out.r2L = text(BX + G + ((RATIO - 1) * G) / 2, 360, '+ 0.43 kg oxygen', {
			size: 16,
			tone: 'accent'
		});
	} else out.r1 = rect(BX, 265, G, 44, { tone: 'unknown', fill: 0, width: 2, dashed: true });
	return out;
}

// ── Step 3: atoms ───────────────────────────────────────────────────────────
function atom(id: string, x: number, y: number, sym: string, tone: Tone): Entities {
	return {
		[`${id}c`]: circle(x, y, 18, { tone }),
		[`${id}t`]: text(x, y + 1, sym, { size: 15, tone })
	};
}

function atoms(): Entities {
	let out: Entities = {};
	const add = (e: Entities) => (out = { ...out, ...e });
	(
		[
			[80, 95],
			[125, 95],
			[80, 145],
			[125, 145]
		] as [number, number][]
	).forEach(([x, y], i) => add(atom(`fe${i}`, x, y, 'Fe', 'muted')));
	[75, 120, 165].forEach((y, i) => {
		add(atom(`oa${i}`, 240, y, 'O', 'error'));
		add(atom(`ob${i}`, 278, y, 'O', 'error'));
	});
	[95, 150].forEach((y, u) => {
		['O', 'Fe', 'O', 'Fe', 'O'].forEach((s, k) =>
			add(atom(`u${u}${k}`, 450 + 40 * k, y, s, s === 'O' ? 'error' : 'muted'))
		);
	});
	return {
		...out,
		plus: text(182, 120, '+', { size: 26 }),
		arrow: segment(318, 122, 410, 122, { arrow: 'end', width: 3 }),
		feL: text(102, 200, 'iron: 223.2', { size: 16 }),
		oL: text(259, 210, 'oxygen: 96.0', { size: 16, tone: 'error' }),
		oxL: text(530, 200, 'iron oxide: 319.2', { size: 16 }),
		work: panel(
			40,
			245,
			720,
			[
				'$\\ce{4Fe + 3O2 -> 2Fe2O3}$: $223.2 + 96.0 = 319.2$',
				'iron in iron oxide: $223.2 \\div 319.2 = 0.699$ (69.9 %)',
				'rust from 1.00 kg of iron: $1.00 \\div 0.699 = 1.43$ kg',
				'oxygen taken from the air: $1.43 - 1.00 = 0.43$ kg'
			],
			{ title: 'Follow the atoms', size: 17, lineH: 32, highlight: 2 }
		)
	};
}

// ── Step 5: stopping it ─────────────────────────────────────────────────────
function protect(): Entities {
	return {
		...gate(60, 0, true),
		scratch: text(200, 395, 'a scratch in the paint: rust', { size: 16, tone: 'accent' }),
		tab: table(
			390,
			110,
			[
				['Method', 'How it works'],
				['paint', 'keeps water and air off'],
				['oil, grease', 'keeps water and air off'],
				['galvanising', 'zinc corrodes first']
			],
			{ colW: [140, 240], rowH: 42 }
		)
	};
}

const START = { iron: '1.00 kg', rust: '?', total: '?' };
const DONE = bars(1).metrics;

const study: CaseStudyInput = {
	category: 'home',
	uses: ['rusting-and-corrosion', 'conservation-of-mass'],
	lesson: {
		id: 'rusty-gate',
		title: 'Why an iron gate rusts (and gets heavier)',
		summary:
			'After a few monsoons an iron gate is crusted with orange rust. It looks as if the iron is being eaten away, yet the rust weighs more than the iron it came from.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'iron', label: 'Iron left' },
			{ key: 'rust', label: 'Rust made' },
			{ key: 'total', label: 'Total mass' }
		],
		steps: [
			{
				short: 'A rusty gate',
				chapter: 'problem',
				title: 'What does the rust weigh?',
				body: [
					'An iron gate stands in the rain through a few monsoons. Its bars and bottom rail grow patches of orange, flaky <b>rust</b>.',
					'Say 1.00 kg of the gate’s iron rusts all the way through. Would the rust weigh less than 1.00 kg, the same, or more?'
				],
				callout: {
					kind: 'concept',
					text: 'Rusting is the corrosion of iron: the metal slowly reacting with the air and water around it.'
				},
				changes: ['+ an iron gate with rust', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...gate(60, 1),
						info: panel(420, 100, 340, ['iron that rusts: 1.00 kg', 'rust it makes: ? kg'], {
							title: 'The gate',
							size: 18
						}),
						q: text(590, 300, 'rust: ? kg', { size: 30, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Lighter or heavier?',
				chapter: 'predict',
				title: 'Does rusting make the iron lighter?',
				body: [
					'Rust crumbles and flakes off, so it looks as if the iron is being eaten away. Make a guess.'
				],
				revealBody: [
					'<b>Heavier: about 1.43 kg.</b> Every iron atom stays, and oxygen atoms from the air join on. The extra 0.43 kg is oxygen.'
				],
				changes: ['− the gate', '+ mass bars', '~ (after you answer) the rust bar'],
				metrics: START,
				predict: {
					question: '1.00 kg of iron rusts completely. The dry rust weighs about…',
					choices: [
						{
							text: 'Less than 1.00 kg: rust eats the iron away',
							hint: 'No atoms leave. Every iron atom is still there, in the rust, and something joins on.'
						},
						{
							text: 'Exactly 1.00 kg: mass is always conserved',
							hint: 'Mass is conserved, but count everything that reacts. Oxygen from the air joins the iron.'
						},
						{ text: 'About 1.43 kg', correct: true },
						{
							text: 'About 2 kg: rust takes up much more space',
							hint: 'Rust is puffy and takes up more room, but mass is about atoms, not size. Only oxygen is added.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { iron: '0 kg', rust: '1.43 kg', total: '1.43 kg' }
							}
						: {}
			},
			{
				short: 'Follow the atoms',
				chapter: 'derive',
				title: 'Oxygen from the air joins the iron',
				body: [
					'Rusting needs <b>both water and oxygen</b>. Iron atoms join with oxygen atoms from the air: $\\ce{4Fe + 3O2 -> 2Fe2O3}$. Count them: 4 iron and 6 oxygen atoms on each side.',
					'With relative atomic masses (Fe 55.8, O 16.0), 223.2 parts of iron join 96.0 parts of oxygen to make 319.2 parts of iron oxide, which is 69.9 % iron. So 1.00 kg of iron makes $1.00 \\div 0.699 =$ <b>1.43 kg</b> of rust. Nothing is lost: 1.00 + 0.43 = 1.43.'
				],
				callout: {
					kind: 'tip',
					text: 'This is dry iron oxide. Real rust also traps water ($\\ce{Fe2O3.xH2O}$), so a lump of wet rust weighs even more.'
				},
				changes: ['− the bars', '+ atoms before and after', '+ the working'],
				metrics: DONE,
				scene: { entities: atoms() }
			},
			{
				short: 'Rust it bit by bit',
				chapter: 'explore',
				title: 'The more it rusts, the heavier it gets',
				body: [
					'Drag the slider to rust more of the 1.00 kg of iron. The grey part is iron still left as metal; the orange part is rust.',
					'Every 1 kg of iron that rusts becomes 1.43 kg of rust. So half rusted, the iron and rust together weigh 1.22 kg. The total only goes <b>up</b>.'
				],
				changes: ['− the atoms', '+ mass bars', '+ slider: part rusted'],
				metrics: bars(0.5).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'part', label: 'Iron rusted (%)', min: 0, max: 100, step: 5, value: 50 }
					]
				},
				scene: bars(0.5).scene,
				live: (v) => bars(Math.max(0, Math.min(100, Math.round(Number(v.part)))) / 100)
			},
			{
				short: 'Stopping it',
				chapter: 'insight',
				title: 'Keep the water and air off',
				body: [
					'Rust is crumbly and flakes off, which leaves fresh iron open to the rain, so a gate keeps on rusting. To stop it, keep water and oxygen away from the iron.',
					'<b>Paint</b> and <b>oil</b> make a barrier. A <b>galvanised</b> gate has a coat of zinc, which is more reactive, so the zinc corrodes instead of the iron. A painted gate rusts only where the paint is scratched.'
				],
				callout: {
					kind: 'warn',
					text: 'A rusty gate seems to lose iron, because flakes fall off and the bars get thinner. The mass hasn’t vanished: it is in the flakes on the ground, and they carry the oxygen too.'
				},
				changes: [
					'− the slider and bars',
					'+ a painted gate with one scratch',
					'+ ways to stop rust'
				],
				metrics: DONE,
				scene: { entities: protect() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Iron rusts when it has <b>both water and oxygen</b>.</li><li>$\\ce{4Fe + 3O2 -> 2Fe2O3}$: oxygen from the air joins the iron.</li><li>1.00 kg of iron becomes about <b>1.43 kg</b> of dry rust. The extra 0.43 kg is oxygen; no mass is lost.</li><li>Paint, oil and a zinc coat (galvanising) stop rust.</li><li>Chemistry used: rusting and corrosion; conservation of mass.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same mass gain happens when anything burns into a solid: burning magnesium ribbon makes ash heavier than the metal.'
				},
				changes: ['− the painted gate', '+ rules'],
				metrics: DONE,
				scene: {
					entities: {
						...gate(60, 1),
						rules: panel(
							420,
							100,
							350,
							[
								'iron + oxygen → iron oxide',
								'1.00 kg iron → 1.43 kg rust',
								'stop it: paint, oil, zinc'
							],
							{ title: 'Rules', size: 18 }
						)
					}
				}
			}
		]
	}
};

export default study;
