import type { Entity } from '@dfs/engine';
import { microbe, plant } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 7.
 * Setting: the rice–wheat fields of Punjab, where many farmers fit a short
 * crop of summer moong (about two months) between the wheat harvest in
 * April and rice planting in June or July.
 *
 * Numbers (checked):
 * - Air is about 78 % N₂ (lesson nitrogen-cycle).
 * - Wheat grain protein is roughly 12 %; protein ≈ N × 5.7, so grain is about
 *   2 % N. A 4 t/ha harvest (a rounded, typical Punjab figure) carries away
 *   4000 × 0.02 = 80 kg N/ha. Stated in the text as rough.
 * - Pulses fix from near zero to about 400 kg N/ha in a season (GRDC review
 *   papers, Peoples et al.); "tens of kg, sometimes well over 100" is the
 *   honest summary. Field studies of chickpea (GRDC, Australia) measured an
 *   extra 20–70 kg N/ha for the following crop compared with wheat.
 * - Urea CO(NH₂)₂: 28 / 60 = 46.7 % N, sold as 46 % N; Indian urea bags hold
 *   45 kg (since 2018). Slider 0–80 kg N: urea = N / 0.46, bags = urea / 45.
 *   40 kg N → 87 kg urea → 1.9 bags; 46 kg N → 100 kg urea.
 * - Plenty of nitrate in the soil cuts nodulation and fixation (Campbell;
 *   Raven): the legume takes up the cheaper nitrogen instead.
 *
 * The field timeline, sacks, root with nodules and the cut nodule are built
 * from generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

const UREA_N = 0.46;
const BAG = 45;

/** A round blob as a polygon (so it can be part-filled). */
function blob(x: number, y: number, r: number, tone: T, fill = 0.4, ry = r): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * Math.PI * 2;
		pts.push(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * ry));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A sack (urea or grain) with a label on it. */
function sack(id: string, x: number, y: number, label: string, tone: T, alpha = 1): Entities {
	return {
		[id]: {
			...polygon([x - 30, y - 34, x + 30, y - 34, x + 38, y + 34, x - 38, y + 34], {
				tone,
				fill: 0.3,
				width: 2
			}),
			alpha
		},
		[`${id}Tie`]: { ...segment(x - 18, y - 34, x + 18, y - 34, { tone, width: 5 }), alpha },
		[`${id}T`]: { ...text(x, y + 4, label, { size: 14 }), alpha }
	};
}

// ── The season strip: wheat, moong, rice ───────────────────────────────────
function seasons(focus: number, q: boolean): Entities {
	const crops: [string, string, number, number, T][] = [
		['wheat', 'Nov – Apr', 40, 300, 'given'],
		['moong', 'Apr – Jun', 350, 140, 'result'],
		['rice', 'Jun – Oct', 500, 260, 'blue']
	];
	const out: Entities = {
		head: text(400, 46, 'One year on a Punjab field', { size: 18 })
	};
	crops.forEach(([name, when, x, w, tone], i) => {
		const a = focus < 0 || focus === i ? 1 : 0.35;
		out[`s${i}`] = { ...rect(x, 75, w, 70, { tone, fill: 0.25, width: 2 }), alpha: a };
		out[`s${i}T`] = { ...text(x + w / 2, 100, name, { size: 18 }), alpha: a };
		out[`s${i}W`] = { ...text(x + w / 2, 126, when, { size: 14, bold: false }), alpha: a };
	});
	if (q) {
		out.q = text(420, 185, 'nitrogen left for the rice: ? kg per hectare', {
			size: 18,
			tone: 'unknown'
		});
		out.qA = segment(420, 165, 420, 148, { tone: 'unknown', width: 2, arrow: 'end' });
	}
	return out;
}

// ── A pulse plant's roots with nodules ─────────────────────────────────────
function roots(x0: number, nodules: boolean): Entities {
	const out: Entities = {
		soil: rect(x0 - 190, 150, 380, 270, { tone: 'accent', fill: 0.1, width: 1.5 }),
		shoot: plant(x0, 150, 'dicot', { s: 0.32, soil: false, show: ['leaves', 'stem', 'flower'] }),
		main: polygon([x0, 150, x0 + 4, 230, x0 - 4, 310, x0 + 2, 400], {
			tone: 'muted',
			open: true,
			width: 6
		}),
		r1: polygon([x0 + 2, 200, x0 - 60, 240, x0 - 120, 300], {
			tone: 'muted',
			open: true,
			width: 3
		}),
		r2: polygon([x0 + 2, 220, x0 + 70, 260, x0 + 130, 320], {
			tone: 'muted',
			open: true,
			width: 3
		}),
		r3: polygon([x0 - 3, 300, x0 - 70, 340, x0 - 120, 395], {
			tone: 'muted',
			open: true,
			width: 3
		}),
		r4: polygon([x0, 320, x0 + 60, 355, x0 + 110, 400], { tone: 'muted', open: true, width: 3 })
	};
	if (nodules)
		[
			[x0 - 60, 240],
			[x0 - 95, 272],
			[x0 + 55, 252],
			[x0 + 100, 290],
			[x0 - 55, 330],
			[x0 - 100, 372],
			[x0 + 45, 345],
			[x0 + 90, 384]
		].forEach(([x, y], i) => (out[`nod${i}`] = blob(x!, y!, 10, 'error', 0.45)));
	return out;
}

// ── Step 5: the slider ─────────────────────────────────────────────────────
function saving(n: number) {
	const urea = n / UREA_N;
	const bags = urea / BAG;
	const out: Entities = {
		work: panel(
			420,
			70,
			350,
			[
				`nitrogen left: ${n} kg per hectare`,
				`urea is 46 % nitrogen`,
				`$${n} \\div 0.46 = ${Math.round(urea)}$ kg of urea`,
				`$${Math.round(urea)} \\div 45 = ${bags.toFixed(1)}$ bags`
			],
			{ title: 'Urea the rice needs less of', size: 17, highlight: 3 }
		),
		note: text(595, 330, 'a 45 kg bag: the size sold in India', { size: 14, tone: 'muted' }),
		note2: text(595, 360, 'real amounts vary with crop, soil and weather', {
			size: 14,
			tone: 'muted'
		}),
		head: text(200, 60, 'bags of urea saved per hectare', { size: 16 })
	};
	for (let i = 0; i < 4; i++) {
		const x = 110 + (i % 2) * 150;
		const y = 160 + Math.floor(i / 2) * 150;
		const part = Math.max(0, Math.min(1, bags - i));
		Object.assign(out, sack(`bag${i}`, x, y, 'urea', 'blue', part > 0 ? 0.25 + 0.75 * part : 0.12));
	}
	return {
		scene: { entities: out },
		metrics: { n: `${n} kg/ha`, urea: `${Math.round(urea)} kg/ha` }
	};
}

const study: CaseStudyInput = {
	category: 'farm',
	uses: ['nitrogen-cycle', 'other-ways-to-feed'],
	lesson: {
		id: 'pulses-and-soil',
		title: 'Why farmers sow pulses between cereal crops',
		summary:
			'A two-month crop of moong between wheat and rice leaves the soil richer in nitrogen. Follow the nitrogen from the air into pink root nodules, and count the urea it can save.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'n', label: 'Nitrogen left' },
			{ key: 'urea', label: 'Urea saved' }
		],
		steps: [
			{
				short: 'A gap in the year',
				chapter: 'problem',
				title: 'What does a moong crop leave behind?',
				body: [
					'In Punjab many fields grow wheat through the winter and rice through the monsoon. Between the wheat harvest in April and rice planting in June, some farmers squeeze in <b>summer moong</b>, a pulse that is ready in about two months.',
					'They pick the beans, plough the rest of the plants into the soil, and find the rice needs less fertiliser. <b>Where did that extra nitrogen come from, and how much can it be?</b>'
				],
				changes: ['+ a year of crops on one field', '+ the unknown: nitrogen left for the rice'],
				metrics: { n: '?', urea: '?' },
				scene: { entities: seasons(-1, true) }
			},
			{
				short: 'Harvests take it',
				chapter: 'insight',
				title: 'Every harvest carries nitrogen away',
				body: [
					'Wheat grain is about 12 % protein, and protein is about one-sixth nitrogen, so the grain is roughly <b>2 % nitrogen</b>. A harvest of 4 tonnes per hectare (a rounded, typical figure) takes away about $4000 \\times 0.02 = 80$ kg of nitrogen.',
					'Air above the field is 78 % nitrogen gas, $\\ce{N2}$, but its <b>triple bond</b> is too strong for any plant to break. Roots take nitrogen up as nitrate or ammonium, and those run short first.'
				],
				changes: ['~ the wheat stands out', '+ a sack of grain and its nitrogen'],
				metrics: { n: '?', urea: '?' },
				scene: {
					entities: {
						...seasons(0, false),
						...sack('grain', 170, 290, 'wheat', 'given'),
						out: segment(230, 290, 330, 290, { tone: 'given', width: 3, arrow: 'end' }),
						outT: text(170, 350, '4 t of grain per hectare', { size: 15 }),
						outT2: text(280, 270, 'off the field', { size: 14, tone: 'given' }),
						work: panel(
							400,
							220,
							370,
							[
								'grain: about 2 % nitrogen',
								'$4000 \\times 0.02 = 80$ kg',
								'leaves the field each harvest'
							],
							{ title: 'Nitrogen in the harvest', size: 17, highlight: 1 }
						)
					}
				}
			},
			{
				short: 'Partners in nodules',
				chapter: 'insight',
				title: 'Moong roots carry nitrogen fixers',
				body: [
					'Pull up a moong plant and its roots carry small lumps: <b>root nodules</b>. Inside live <b>rhizobia</b>, bacteria such as <b><i>Rhizobium</i></b> (in moong mostly its close relative <i>Bradyrhizobium</i>). With the enzyme <b>nitrogenase</b> they break the triple bond and turn nitrogen gas from the soil air into <b>ammonia</b>: <b>nitrogen fixation</b>.',
					'It is a trade. The plant feeds the bacteria sugar from its leaves; the bacteria pass fixed nitrogen to the plant, which builds it into proteins. Wheat and rice form no such nodules.'
				],
				callout: {
					kind: 'concept',
					text: 'Many farmers coat pulse seed with a <i>Rhizobium</i> culture before sowing, a <b>biofertiliser</b>, so that the right bacteria are there to form nodules.'
				},
				changes: ['− the year strip', '+ moong roots with nodules', '+ a nodule bacterium'],
				metrics: { n: '?', urea: '?' },
				scene: {
					entities: {
						...roots(210, true),
						bac: microbe(600, 120, 'bacillus', { s: 0.45 }),
						bacT: text(600, 190, '$\\textit{Rhizobium}$, inside each nodule', { size: 15 }),
						trade: panel(
							440,
							240,
							330,
							[
								'plant → bacteria: sugar',
								'bacteria → plant: ammonia',
								'$\\ce{N2}$ → $\\ce{NH3}$ by nitrogenase'
							],
							{ title: 'The trade', size: 16, lineH: 36 }
						),
						nL: segment(420, 300, 320, 296, { tone: 'muted', width: 1.2 })
					}
				}
			},
			{
				short: 'Pink means working',
				chapter: 'insight',
				title: 'Cut a nodule: pink inside',
				body: [
					'A working nodule is <b>pink</b> inside. The colour is <b>leghaemoglobin</b>, which binds oxygen. Nitrogenase is damaged by oxygen, so leghaemoglobin keeps oxygen away from the enzyme while still supplying the bacteria’s respiration.',
					'This is a check farmers use: pink nodules are fixing nitrogen; white or green ones are not.'
				],
				changes: ['− the bacterium', '+ one nodule cut open, and a white one'],
				metrics: { n: '?', urea: '?' },
				scene: {
					entities: {
						...roots(210, true),
						cut: blob(560, 170, 80, 'error', 0.35),
						cutT: text(560, 275, 'working: pink', { size: 16, tone: 'error' }),
						dead: blob(560, 340, 34, 'muted', 0.15),
						deadT: text(606, 340, 'white: not fixing', {
							size: 15,
							tone: 'muted',
							anchor: 'start'
						}),
						zoom: segment(320, 296, 480, 190, { tone: 'muted', width: 1.2, dashed: true })
					}
				}
			},
			{
				short: 'Count the urea',
				chapter: 'explore',
				title: 'How much fertiliser does it replace?',
				body: [
					'Field studies give a wide range: a pulse crop may fix anything from almost nothing to a few hundred kg of nitrogen per hectare, depending on the crop, soil and weather. Studies of chickpea, for example, found the next crop had about 20–70 kg more nitrogen per hectare than after wheat.',
					'Drag the slider to set the nitrogen left for the rice. Urea is 46 % nitrogen, so every kg of nitrogen in the soil is about 2.2 kg of urea the farmer need not buy.'
				],
				changes: ['− the roots', '+ slider: nitrogen left', '+ bags of urea it replaces'],
				metrics: saving(40).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'n', label: 'Nitrogen left (kg/ha)', min: 0, max: 80, step: 5, value: 40 }
					]
				},
				scene: saving(40).scene,
				live: (v) => saving(Number(v.n))
			},
			{
				short: 'Where it goes',
				chapter: 'derive',
				title: 'Most of the gain leaves in the beans',
				body: [
					'The moong builds most of its fixed nitrogen into protein-rich beans, and those are picked and sold. What stays is the nitrogen in the roots, nodules, stems and leaves, released when they rot and decomposers turn their proteins into ammonium and then nitrate.',
					'So the benefit to the rice depends on ploughing the plants back in, and on the nodules having worked at all.'
				],
				callout: {
					kind: 'warn',
					text: 'A pulse is not automatic fertiliser. Without the right <i>Rhizobium</i> in the soil it forms few nodules. On soil already rich in nitrate it fixes less, taking up the easy nitrogen instead. And if the whole plant is carried off the field, most of the gain goes with it.'
				},
				changes: ['− the urea bags', '+ where the fixed nitrogen ends up'],
				metrics: { n: 'about 20–70 kg/ha', urea: 'about 40–150 kg/ha' },
				scene: {
					entities: {
						...roots(210, true),
						air: text(560, 60, '$\\ce{N2}$ from the air', { size: 17, tone: 'blue' }),
						a0: segment(560, 80, 560, 120, { tone: 'blue', width: 3, arrow: 'end' }),
						fix: rect(470, 125, 180, 50, { tone: 'error', fill: 0.2, width: 2 }),
						fixT: text(560, 150, 'fixed in nodules', { size: 15 }),
						a1: segment(520, 178, 470, 240, { tone: 'given', width: 3, arrow: 'end' }),
						a2: segment(600, 178, 660, 240, { tone: 'result', width: 3, arrow: 'end' }),
						beans: text(460, 265, 'beans: picked, sold', { size: 15, tone: 'given' }),
						beans2: text(460, 290, '(most of it)', { size: 14, tone: 'muted' }),
						left: text(670, 265, 'roots, stems, leaves', { size: 15, tone: 'result' }),
						left2: text(670, 290, 'ploughed in, rot', { size: 14, tone: 'muted' }),
						a3: segment(670, 310, 670, 350, { tone: 'result', width: 3, arrow: 'end' }),
						soilN: text(640, 375, 'nitrate for the rice', { size: 16, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Each harvest carries nitrogen away: about 80 kg per hectare in 4 t of wheat grain.</li><li>Plants cannot use the air’s $\\ce{N2}$; <i>Rhizobium</i> in pulse <b>root nodules</b> fixes it with <b>nitrogenase</b>, in exchange for sugar.</li><li>Working nodules are pink with <b>leghaemoglobin</b>, which keeps oxygen off the enzyme.</li><li>Roots and stems ploughed in leave some nitrogen for the next crop: tens of kg per hectare, each kg replacing about 2.2 kg of urea.</li><li>Botany used: the nitrogen cycle; plants that trade with bacteria.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Growing crops in turn like this is <b>crop rotation</b>: the cereal takes nitrogen, the pulse and its bacteria put some back.'
				},
				changes: ['− the arrows', '+ the year again, with the moong'],
				metrics: { n: 'about 20–70 kg/ha', urea: 'about 40–150 kg/ha' },
				scene: {
					entities: {
						...seasons(1, false),
						rules: panel(
							130,
							190,
							540,
							[
								'wheat takes away about 80 kg nitrogen per hectare',
								'rhizobia in moong nodules fix $\\ce{N2}$',
								'pink nodules: leghaemoglobin at work',
								'ploughed-in plants leave tens of kg for the rice'
							],
							{ title: 'Rules', size: 16, highlight: 3 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'A moong crop leaves 46 kg of nitrogen per hectare for the next crop. Urea is 46 % nitrogen. How many kg of urea per hectare does that replace?',
				answer: 100,
				tolerance: 2,
				unit: 'kg',
				explain: '46 ÷ 0.46 = 100 kg of urea carries the same nitrogen.'
			},
			{
				kind: 'choice',
				question:
					'A farmer sows gram on a field that was given heavy doses of nitrogen fertiliser the season before. What is most likely?',
				choices: [
					{ text: 'It fixes far more nitrogen, because it grows faster' },
					{
						text: 'It forms fewer nodules and fixes less, using the soil’s nitrate instead',
						correct: true
					},
					{ text: 'Its nodules turn the fertiliser back into nitrogen gas' },
					{ text: 'Nothing changes: fixation does not depend on the soil' }
				],
				explain:
					'Fixing nitrogen costs the plant a lot of sugar, so with plenty of nitrate in the soil a legume forms fewer nodules and fixes less.'
			},
			{
				kind: 'choice',
				question:
					'Two farmers grow the same moong crop. One pulls up whole plants and carries them away; the other picks only the pods and ploughs in the rest. Whose next crop gets more nitrogen from the moong?',
				choices: [
					{ text: 'The one who ploughs in the rest of the plant', correct: true },
					{ text: 'The one who removes whole plants, since the nodules stay behind' },
					{ text: 'Both the same: the nitrogen was fixed into the soil, not the plant' }
				],
				explain:
					'Fixed nitrogen goes into the plant’s own tissues; only what is left on the field rots and becomes nitrate for the next crop.'
			}
		]
	}
};

export default study;
