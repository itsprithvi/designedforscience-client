import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { chart, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 11, `vulture-crash`.
 * Uses animals-and-ecosystems (the three Gyps vultures fell by more than
 * 95 % from the early 1990s to the mid-2000s; scavengers; diclofenac in
 * treated cattle carcasses causes kidney failure; veterinary diclofenac
 * banned in India in 2006; meloxicam safe; more carcasses, dogs and rabies
 * risk; Pinjore breeding centre; vulture-safe zones) and biodiversity-loss
 * (IUCN Red List: the white-rumped vulture is Critically Endangered;
 * extinction drivers).
 *
 * Sources (checked):
 * - Prakash et al. 2003, 2007: declines of more than 95 % (white-rumped
 *   99.9 %, Indian and slender-billed 96.8 %, 1992–2007).
 * - Oaks et al. 2004 (Nature 427: 630): diclofenac residues in livestock
 *   carcasses cause kidney failure and visceral gout (uric acid deposits on
 *   the organs) in vultures; birds died within days of a contaminated meal.
 *   It is not a slow build-up over years like DDT.
 * - Green et al. 2004 (J Appl Ecol 41: 793): the observed declines could be
 *   explained if only between 1 in 130 and 1 in 760 carcasses available to
 *   vultures held lethal diclofenac.
 * - Taggart et al. 2007 / Green et al. 2007: diclofenac found in about 10 %
 *   of cattle carcasses sampled in India in 2004–05 (about 1 in 10).
 *   10 ÷ 1 per 130 and per 760: 1/10 ÷ 1/130 = 13, 1/10 ÷ 1/760 = 76.
 * - Swan et al. 2006: meloxicam safe for Gyps vultures. Naidoo et al. 2010:
 *   ketoprofen also toxic to vultures. Aceclofenac is metabolised to
 *   diclofenac (Galligan et al. 2016); India banned veterinary ketoprofen
 *   and aceclofenac in 2023.
 * - Gyps vultures lay one egg a clutch and first breed at about five years.
 * - Compound fall: a constant yearly loss r over 15 years leaves (1 − r)^15;
 *   95 % lost needs 1 − 0.05^(1/15) = 0.181, about 18 % a year (python3).
 *   18 % → 5.1 left of 100; 10 % → 20.6; 30 % → 0.5.
 * Built from generic shapes: the carcass, the food-chain boxes and arrows;
 * the vultures are the kit's `bird`, the cow the kit's `cow`.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Step 1: a flock then and now ───────────────────────────────────────────
function flocks(): Entities {
	const e: Entities = {
		t1: T(200, 60, 'early 1990s: a flock at a carcass', 17),
		t2: T(600, 60, 'mid-2000s: ?', 17, { tone: 'unknown' }),
		div: segment(400, 80, 400, 400, { width: 1.5, tone: 'muted', dashed: true }),
		c1: polygon([120, 360, 160, 330, 250, 328, 290, 360], { tone: 'muted', fill: 0.35, width: 2 }),
		c2: polygon([520, 360, 560, 330, 650, 328, 690, 360], { tone: 'muted', fill: 0.35, width: 2 }),
		c2L: T(605, 395, 'carcass left to rot', 15, { tone: 'muted' })
	};
	const spots: [number, number][] = [
		[90, 130],
		[160, 110],
		[240, 125],
		[310, 115],
		[120, 200],
		[200, 185],
		[280, 200],
		[150, 270],
		[250, 270],
		[330, 260]
	];
	spots.forEach(([x, y], i) => {
		e[`v${i}`] = animal(x, y, 'bird', { s: 0.3, tone: 'given', facing: i % 2 ? 'left' : 'right' });
	});
	e.v0b = animal(600, 200, 'bird', { s: 0.3, tone: 'given', alpha: 0.5 });
	e.q = T(600, 140, '?', 44, { tone: 'unknown' });
	return e;
}

// ── Step 3: compound fall (slider) ─────────────────────────────────────────
function fall(r: number) {
	const years = Array.from({ length: 16 }, (_, t) => t);
	const left = years.map((t) => Math.round(100 * (1 - r / 100) ** t * 10) / 10);
	const exact = 100 * (1 - r / 100) ** 15;
	const fmt = (v: number) => (v < 1 && v > 0 ? v.toFixed(2) : `${Math.round(v * 10) / 10}`);
	const end = fmt(exact);
	const lost = exact < 1 && exact > 0 ? (100 - exact).toFixed(2) : fmt(100 - exact);
	return {
		scene: {
			entities: {
				c: chart(
					90,
					90,
					460,
					260,
					years.map((t) => (t % 5 === 0 ? `${t}` : '')),
					[left],
					{
						max: 100,
						ticks: 25,
						yLabel: 'vultures left, of 100',
						catTones: years.map((t) => (t === 15 ? 'accent' : 'given')),
						gap: 0.2
					}
				),
				xL: T(320, 400, 'years', 15, { tone: 'muted' }),
				goal: segment(90, 90 + 260 * 0.95, 550, 90 + 260 * 0.95, {
					width: 2,
					tone: 'error',
					dashed: true
				}),
				goalL: T(560, 90 + 260 * 0.95, '5 left', 15, { anchor: 'start', tone: 'error' }),
				work: panel(
					580,
					90,
					190,
					[`lose ${r} % a year`, `after 15 years: ${end}`, `lost: ${lost} %`],
					{ title: 'Of 100 birds', size: 16, highlight: 1 }
				)
			} as Entities
		},
		metrics: { rate: `${r} % a year`, left: `${end} of 100 after 15 years` }
	};
}
const clampR = (v: unknown) => {
	const n = Number(v);
	return Number.isFinite(n) ? Math.max(0, Math.min(40, Math.round(n))) : 18;
};

// ── Step 4: the chain ──────────────────────────────────────────────────────
function box(p: string, x: number, y: number, w: number, label: string, tone: Tone): Entities {
	return {
		[`${p}b`]: rect(x - w / 2, y - 26, w, 52, { tone, fill: 0.15, width: 2 }),
		[`${p}L`]: T(x, y, label, 16, { tone, w })
	};
}
function chain(): Entities {
	return {
		cow: animal(110, 150, 'cow', { s: 0.5 }),
		cowL: T(122, 215, 'sick cow given diclofenac', 15),
		a1: arrow(200, 150, 290, 150),
		...box('k', 380, 150, 170, 'it dies: carcass', 'muted'),
		a2: arrow(470, 150, 540, 150),
		v: animal(650, 150, 'bird', { s: 0.5, tone: 'given' }),
		vL: T(650, 215, 'vultures feed together', 15, { tone: 'given' }),
		a3: arrow(650, 240, 650, 290),
		...box('d', 650, 330, 220, 'kidneys fail in days', 'error'),
		g: T(330, 330, 'white uric-acid crust on the organs: visceral gout', 15, {
			tone: 'error',
			w: 380
		})
	};
}

function recapChain(): Entities {
	const c = chain();
	delete c.g;
	return c;
}

// ── Step 5: how little was needed ──────────────────────────────────────────
function dose(): Entities {
	const row = (p: string, y: number, n: number, label: string, tone: Tone): Entities => ({
		[`${p}b`]: rect(245, y, Math.max(4, (1 / n) * 4000), 34, { tone, fill: 0.5, width: 1.5 }),
		[`${p}L`]: T(230, y + 17, label, 16, { anchor: 'end', tone })
	});
	return {
		t: T(400, 50, 'share of carcasses holding diclofenac', 18),
		...row('s', 90, 10, 'found in 2004–05', 'error'),
		sV: T(663, 107, 'about 1 in 10', 16, { anchor: 'start', tone: 'error' }),
		...row('h', 160, 130, 'enough for the crash', 'accent'),
		hV: T(285, 177, '1 in 130', 16, { anchor: 'start', tone: 'accent' }),
		...row('l', 220, 760, '… or even', 'accent'),
		lV: T(260, 237, '1 in 760', 16, { anchor: 'start', tone: 'accent' }),
		work: panel(
			160,
			290,
			480,
			[
				'$\\tfrac{1}{10} \\div \\tfrac{1}{130} = 13$ times more than needed',
				'$\\tfrac{1}{10} \\div \\tfrac{1}{760} = 76$ times more'
			],
			{ title: 'Green et al. 2004; Taggart et al. 2007', size: 16 }
		)
	};
}

// ── Step 6: what followed, and the rescue ──────────────────────────────────
function after(): Entities {
	return {
		...box('a', 130, 110, 200, 'fewer vultures', 'given'),
		x1: arrow(230, 110, 290, 110),
		...box('b', 400, 110, 200, 'carcasses rot', 'muted'),
		x2: arrow(500, 110, 560, 110),
		...box('c', 660, 110, 200, 'more dogs, rats', 'accent'),
		x3: arrow(660, 140, 660, 190),
		...box('d', 660, 220, 200, 'rabies risk', 'error'),
		fix: panel(
			60,
			200,
			460,
			[
				'2006: veterinary diclofenac banned',
				'meloxicam: a vulture-safe painkiller',
				'Pinjore: breeding for release',
				'vulture-safe zones: drugs checked'
			],
			{ title: 'The rescue', size: 16, highlight: 1 }
		),
		slow: T(400, 405, 'one egg a year, first breeding at about 5 years: recovery is slow', 16, {
			tone: 'given',
			w: 700
		})
	};
}

const START = { rate: '?', left: 'fewer than 5 of 100' };
const DONE = { rate: 'about 18 % a year', left: 'about 5 of 100 after 15 years' };

const study: CaseStudyInput = {
	category: 'wild',
	uses: ['animals-and-ecosystems', 'biodiversity-loss'],
	lesson: {
		id: 'vulture-crash',
		title: 'How a cattle painkiller nearly wiped out India’s vultures',
		summary:
			'In about fifteen years, more than 95 of every 100 of India’s commonest vultures died. The cause was a cheap painkiller for cows, and a single contaminated meal was enough.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'rate', label: 'Yearly loss' },
			{ key: 'left', label: 'Vultures left' }
		],
		steps: [
			{
				short: 'Empty skies',
				chapter: 'problem',
				title: 'Where did the vultures go?',
				body: [
					'In the early 1990s, a dead cow on the edge of an Indian town drew dozens of vultures, which stripped it in hours. By the mid-2000s, three resident <i>Gyps</i> vultures had fallen by <b>more than 95 %</b>. Fewer than 5 of every 100 were left.',
					'The cause turned out to be a medicine given to cattle, in tiny amounts. <b>How could so little of it kill so many birds, so fast?</b>'
				],
				changes: ['+ a flock at a carcass, then', '+ an empty carcass, later'],
				metrics: START,
				scene: { entities: flocks() }
			},
			{
				short: 'A steady fall',
				chapter: 'derive',
				title: 'What a 95 % fall means, year by year',
				body: [
					'Losing 95 % over about 15 years (1992–2007) does not need a sudden disaster. Suppose the same share is lost every year. Then what is left after 15 years is $(1 - r)^{15}$, and that must be 0.05.',
					'So $1 - r = 0.05^{1/15} \\approx 0.82$: a loss of about <b>18 % a year</b>, every year. Each year’s loss is taken from a smaller population, which is why the curve flattens out near the bottom (a simple model).'
				],
				changes: ['− the flocks', '+ the working'],
				metrics: DONE,
				scene: {
					entities: {
						w: panel(
							120,
							80,
							560,
							[
								'left after 15 years: $(1 - r)^{15} = 0.05$',
								'$1 - r = 0.05^{1/15} \\approx 0.82$',
								'$r \\approx 0.18$: about 18 % lost a year',
								'check: $100 \\times 0.82^{15} \\approx 5$'
							],
							{ title: 'A compound fall', size: 18, highlight: 2 }
						),
						v: animal(400, 360, 'bird', { s: 0.45, tone: 'given', alpha: 0.6 })
					}
				}
			},
			{
				short: 'Yearly loss',
				chapter: 'explore',
				title: 'Small yearly losses add up',
				body: [
					'Drag the slider to set the share of vultures lost each year, and watch 100 birds over 15 years. At 10 % a year about 21 are left; at 18 %, about 5; at 30 %, fewer than 1.',
					'Vultures cannot make up the losses quickly: a pair raises at most one chick a year and young birds do not breed until they are about five. Even a few per cent lost each year can be more than such slow breeders replace.'
				],
				changes: ['− the working', '+ slider: yearly loss', '+ 100 vultures over 15 years'],
				metrics: fall(18).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'r', label: 'Lost each year (%)', min: 0, max: 40, step: 2, value: 18 }]
				},
				scene: fall(18).scene,
				live: (v) => fall(clampR(v.r))
			},
			{
				short: 'The culprit',
				chapter: 'insight',
				title: 'A painkiller in the food chain',
				body: [
					'From the ecosystems lesson: vultures are <b>scavengers</b>. In 2004 researchers showed that dead vultures had failed kidneys, with organs crusted in white uric acid (<b>visceral gout</b>), and that the birds had eaten cattle treated with <b>diclofenac</b>, a cheap painkiller.',
					'A dose that eased a cow’s pain stayed in its flesh after death. Vultures that fed on it died within days.'
				],
				changes: ['− the slider and bars', '+ the chain: cow, carcass, vultures, kidneys'],
				metrics: DONE,
				scene: { entities: chain() }
			},
			{
				short: 'How little',
				chapter: 'derive',
				title: 'A few poisoned carcasses were enough',
				body: [
					'Vultures feed in crowds, so one contaminated carcass can poison many birds at a sitting. Modelling found that if only between <b>1 in 130</b> and <b>1 in 760</b> carcasses held a lethal dose, that alone could explain the crash (Green et al. 2004).',
					'Surveys in 2004–05 found diclofenac in about <b>1 in 10</b> cattle carcasses. $\\tfrac{1}{10} \\div \\tfrac{1}{130} = 13$ and $\\tfrac{1}{10} \\div \\tfrac{1}{760} = 76$: 13 to 76 times the share needed. Not every contaminated carcass held a lethal dose, but the margin was ample (Green et al. 2007).'
				],
				callout: {
					kind: 'warn',
					text: 'This was not a slow build-up over years, as DDT was in birds of prey. One meal could kill, and the dose harmless to the cow was deadly to the bird. A drug that is safe for one species can be poison for another.'
				},
				changes: ['− the chain', '+ bars: share of carcasses, found and needed', '+ the working'],
				metrics: { rate: '1 in 10 carcasses', left: 'needed: 1 in 130 to 1 in 760' },
				scene: { entities: dose() }
			},
			{
				short: 'After the crash',
				chapter: 'insight',
				title: 'The cascade, and a slow rescue',
				body: [
					'With the scavengers gone, carcasses lay for days. Stray dogs and rats fed on them and multiplied, and dogs carry <b>rabies</b>; studies link the crash to real costs in human health, though their size is debated. The white-rumped vulture is listed as <b>Critically Endangered</b> on the IUCN Red List.',
					'India banned diclofenac for animals in 2006, and <b>meloxicam</b> was found safe for vultures. Some other painkillers, such as ketoprofen and aceclofenac (which the body turns into diclofenac), proved harmful too; India banned both for animals in 2023. Breeding centres, the first at Pinjore, raise birds for release into vulture-safe zones.'
				],
				changes: ['− the bars', '+ the cascade', '+ the rescue'],
				metrics: { rate: 'falls slowed after the ban', left: 'recovery: slow' },
				scene: { entities: after() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Three <i>Gyps</i> vultures fell by over 95 % in about 15 years: about 18 % lost a year, compounded.</li><li>The cause: <b>diclofenac</b> in cattle carcasses, which makes vulture kidneys fail within days.</li><li>Only 1 in 130 to 1 in 760 carcasses needed a lethal dose; about 1 in 10 held some diclofenac.</li><li>Losing a <b>scavenger</b> fed dogs and rats and raised disease risk; slow breeding makes recovery slow.</li><li>Zoology used: keystone species and ecosystems; why species disappear.</li></ul>'
				],
				changes: ['− the cascade', '+ the chain again', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...recapChain(),
						rules: panel(60, 250, 250, ['> 95 % lost', '≈ 18 % a year', '1 in 10 carcasses'], {
							title: 'The crash',
							size: 16,
							highlight: 2
						})
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'About 1 carcass in 10 held diclofenac, but 1 in 760 would have been enough to cause the crash. How many times more contaminated carcasses were there than that?',
				answer: 76,
				tolerance: 0,
				unit: 'times',
				explain: '(1/10) ÷ (1/760) = 760 ÷ 10 = 76.'
			},
			{
				kind: 'choice',
				question: 'Why have India’s vultures been slow to recover even after the 2006 ban?',
				choices: [
					{ text: 'Diclofenac stays in vulture eggs for generations' },
					{
						text: 'A pair raises at most one chick a year and young birds breed only at about five',
						correct: true
					},
					{ text: 'Vultures cannot eat cattle treated with meloxicam' },
					{ text: 'There are no carcasses left for them to eat' }
				],
				explain:
					'Long-lived birds that breed late and raise one chick a year can only grow slowly, even once the poison is gone.'
			},
			{
				kind: 'choice',
				question: 'What made diclofenac so deadly to vultures?',
				choices: [
					{ text: 'It built up slowly over many years of feeding, like DDT' },
					{ text: 'It made the cattle meat taste bad, so vultures starved' },
					{
						text: 'A single meal from a treated carcass could cause kidney failure within days',
						correct: true
					},
					{ text: 'It killed the vultures’ prey' }
				],
				explain:
					'Vultures died of kidney failure soon after one contaminated meal, and they feed in crowds, so a few carcasses killed many birds.'
			}
		]
	}
};

export default study;
