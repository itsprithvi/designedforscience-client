import type { Entity, Tone } from '@dfs/engine';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: autumn colours are not painted by the cold.
 *
 * Facts (checked):
 * - Carotenoids (carotenes and xanthophylls, yellow and orange) sit with
 *   chlorophyll in the chloroplasts all summer; chlorophyll outnumbers them
 *   several times over and masks them. In autumn senescence chlorophyll is
 *   broken down first; carotenoids are broken down more slowly, so they show.
 * - Senescing leaves dismantle chloroplast proteins (Rubisco, the
 *   chlorophyll-binding proteins), which hold most of a leaf's nitrogen, and
 *   move the nitrogen into twigs, trunk and roots. Chlorophyll is broken
 *   down to harmless products first, since loose chlorophyll in light
 *   damages cells. Nitrogen resorption averages about half of the leaf's
 *   nitrogen across species (Aerts 1996: ~50 %).
 * - Many reds (maples, sweetgum, sumac) are anthocyanins made new in
 *   autumn in the cell sap (vacuole), from sugars; favoured by sunny days and
 *   cool, not freezing, nights. A leading explanation: a sunscreen while
 *   nutrients are pulled back (debated).
 * - Browns are tannins left when the other pigments are gone (many oaks).
 * - Timing: shortening days (lengthening nights) are a main trigger in
 *   temperate trees; temperature and drought change timing and speed.
 *   Aspen in northern Sweden began senescence at about the same date each
 *   year (Keskitalo et al. 2005, Plant Physiology).
 * - An abscission layer forms at the base of the leaf stalk; the scar is
 *   sealed (lesson ethylene-and-aba).
 * - Day length at Srinagar (34.1° N): computed from the sunrise equation,
 *   plus ~8 min for refraction and the sun's disc: about 14.4 h in late
 *   June, about 9.9 h in late December. Chinar (Platanus orientalis) colour
 *   peaks in October–November.
 *
 * Leaves (stacked pigment layers), twig and the day-length graph are built
 * from generic shapes. Pigment bars are rough, for the picture.
 */

type Entities = Record<string, Entity>;

/** Outline of a leaf, tip up, centred on (cx, cy). */
function leafPts(cx: number, cy: number, s: number): number[] {
	const tip = cy - 110 * s;
	const base = cy + 90 * s;
	const n = 14;
	const right: number[] = [];
	const left: number[] = [];
	for (let i = 0; i <= n; i++) {
		const u = i / n;
		const y = tip + u * (base - tip);
		const hw = 72 * s * Math.pow(Math.sin(Math.PI * Math.min(u, 0.96)), 0.7);
		right.push(Math.round(cx + hw), Math.round(y));
		left.unshift(Math.round(cx - hw), Math.round(y));
	}
	return [...right, ...left];
}

interface Pigments {
	chl: number;
	car: number;
	anth?: number;
	tan?: number;
}

/** A leaf as stacked pigment layers: yellow, brown, red, then green on top. */
function leaf(id: string, cx: number, cy: number, s: number, p: Pigments): Entities {
	const pts = leafPts(cx, cy, s);
	const layer = (tone: Tone, fill: number, a: number): Entity => ({
		...polygon(pts, { tone, fill, width: 0.5 }),
		alpha: Math.max(0, Math.min(1, a))
	});
	return {
		[`${id}Y`]: layer('given', 0.75, p.car),
		[`${id}B`]: layer('accent', 0.8, p.tan ?? 0),
		[`${id}R`]: layer('error', 0.75, p.anth ?? 0),
		[`${id}G`]: layer('result', 0.85, p.chl),
		[`${id}O`]: polygon(pts, { tone: 'ink', fill: 0, width: 2 }),
		[`${id}M`]: segment(cx, cy - 100 * s, cx, cy + 90 * s, { tone: 'ink', width: 1.5 }),
		[`${id}P`]: segment(cx, cy + 90 * s, cx, cy + 125 * s, { tone: 'ink', width: 3 })
	};
}

/** The "common idea" tag. */
const tag = (x: number, y: number, w: number, label = 'common idea'): Entities => ({
	tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.08, width: 2, dashed: true }),
	tagT: text(x + w / 2, y + 17, label, { size: 16, tone: 'error' })
});

// ── Step 2 and recap: three pigments ───────────────────────────────────────
function three(): Entities {
	return {
		...leaf('L', 160, 180, 0.8, { chl: 1, car: 0 }),
		...leaf('A', 400, 180, 0.8, { chl: 0, car: 1 }),
		...leaf('K', 640, 180, 0.8, { chl: 0, car: 0, anth: 1 }),
		c1: text(160, 310, 'chlorophyll: green', { size: 16, tone: 'result' }),
		c1b: text(160, 336, 'broken down in autumn', { size: 15 }),
		c2: text(400, 310, 'carotenoids: yellow, orange', { size: 16, tone: 'given' }),
		c2b: text(400, 336, 'there all summer', { size: 15 }),
		c3: text(640, 310, 'anthocyanins: red', { size: 16, tone: 'error' }),
		c3b: text(640, 336, 'many made new in autumn', { size: 15 }),
		sum: text(400, 400, 'summer leaf = green on top of yellow; autumn = the green taken away', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── Step 3: slider, chlorophyll left ───────────────────────────────────────
function fade(pct: number) {
	const c = pct / 100;
	const car = 0.6 + 0.4 * c; // carotenoids fall more slowly
	const H = 220;
	const base = 360;
	const chlH = H * c;
	const carH = H * 0.28 * car;
	return {
		scene: {
			entities: {
				...leaf('A', 220, 210, 1.05, { chl: c, car: 1 }),
				barT: text(610, 70, 'pigment in the leaf (rough)', { size: 16 }),
				bChl: rect(520, base - chlH, 70, Math.max(1, chlH), {
					tone: 'result',
					fill: 0.6,
					width: 1.5
				}),
				bCar: rect(640, base - carH, 70, Math.max(1, carH), {
					tone: 'given',
					fill: 0.6,
					width: 1.5
				}),
				axis: segment(500, base, 730, base, { tone: 'muted', width: 1.5 }),
				bChlT: text(555, base + 22, 'chlorophyll', { size: 15, tone: 'result' }),
				bCarT: text(675, base + 22, 'carotenoids', { size: 15, tone: 'given' }),
				pct: text(220, 418, `chlorophyll left: ${pct}%`, { size: 16 })
			}
		}
	};
}

// ── Step 5: toggle, three kinds of tree ────────────────────────────────────
type Kind = 'yellow' | 'red' | 'brown';
const KINDS: Record<Kind, { p: Pigments; title: string; lines: string[] }> = {
	yellow: {
		p: { chl: 0, car: 1 },
		title: 'Yellow: carotenoids unmasked',
		lines: [
			'ginkgo, birch, many poplars',
			'no new pigment needed',
			'the yellow was there all summer'
		]
	},
	red: {
		p: { chl: 0, car: 1, anth: 0.85 },
		title: 'Red: anthocyanins made new',
		lines: [
			'red maples, sweetgum, sumac',
			'made from sugar, in the cell sap',
			'brightest after sunny days',
			'and cool, not freezing, nights'
		]
	},
	brown: {
		p: { chl: 0, car: 0.3, tan: 0.85 },
		title: 'Brown: tannins left behind',
		lines: ['many oaks', 'the other pigments are gone', 'tannins in dead cells stay brown']
	}
};
function kinds(k: Kind) {
	const d = KINDS[k];
	return {
		scene: {
			entities: {
				...leaf('A', 220, 210, 1.05, d.p),
				card: panel(420, 90, 350, d.lines, { title: d.title, size: 17 })
			}
		}
	};
}

// ── Step 6: day length at Srinagar ─────────────────────────────────────────
function dayLength(doy: number): number {
	const lat = (34.1 * Math.PI) / 180;
	const dec = ((23.44 * Math.PI) / 180) * Math.sin((2 * Math.PI * (284 + doy)) / 365);
	const h = Math.acos(-Math.tan(lat) * Math.tan(dec));
	return (2 * h * 12) / Math.PI + 0.13;
}
const GX = (doy: number) => 110 + (doy / 365) * 600;
const GY = (hours: number) => 370 - (hours - 9) * 40;
function graph(): Entities {
	const pts: number[] = [];
	for (let d = 0; d <= 365; d += 7) pts.push(Math.round(GX(d)), Math.round(GY(dayLength(d))));
	const out: Entities = {
		title: text(400, 40, 'Day length in Srinagar, Kashmir (about 34° N)', { size: 17 }),
		band: rect(GX(274), 90, GX(334) - GX(274), 280, { tone: 'given', fill: 0.15, width: 0 }),
		bandT: text((GX(274) + GX(334)) / 2, 76, 'chinars turn', { size: 15, tone: 'given' }),
		xAx: segment(110, 370, 715, 370, { tone: 'muted', width: 1.5 }),
		yAx: segment(110, 370, 110, 100, { tone: 'muted', width: 1.5 }),
		curve: polygon(pts, { tone: 'blue', fill: 0, width: 3, open: true }),
		jun: text(GX(172), GY(14.4) - 18, 'about 14½ h', { size: 15, tone: 'blue' }),
		dec: text(760, 300, 'about 10 h', { size: 15, tone: 'blue', anchor: 'end' }),
		yT: text(60, 90, 'hours', { size: 14, tone: 'muted' })
	};
	for (const hr of [10, 12, 14])
		out[`h${hr}`] = text(85, GY(hr), String(hr), { size: 14, tone: 'muted' });
	'JFMAMJJASOND'.split('').forEach((m, i) => {
		out[`m${i}`] = text(GX(i * 30.4 + 15), 392, m, { size: 14, tone: 'muted' });
	});
	out.note = text(400, 422, 'shortening days, sensed in the leaves, start the change', {
		size: 15
	});
	return out;
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['pigments-and-light', 'photoperiodism', 'ethylene-and-aba'],
	lesson: {
		id: 'autumn-colours',
		title: 'Autumn colours: the yellow was there all along',
		summary:
			'Cold nights do not paint leaves gold. The yellow was hiding under the green all summer, and the tree takes back its green before it lets the leaf go.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Name the pigments behind autumn yellow, orange and red', step: 2 },
			{ text: 'Explain why yellow appears as chlorophyll goes', step: 3 },
			{ text: 'Say why a tree breaks down chlorophyll before dropping a leaf', step: 4 },
			{ text: 'Say what sets the timing of autumn colour', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'Painted by cold?',
				chapter: 'problem',
				title: 'Does the cold paint the leaves?',
				body: [
					'Every autumn the chinar trees of Kashmir, and the maples of Canada, turn from green to gold and red. It happens as the nights get cold.',
					'So the usual story is that the cold “paints” the leaves, the first chilly nights turning them yellow and red. <b>Where do the autumn colours really come from?</b>'
				],
				changes: [
					'+ a summer leaf and an autumn leaf',
					'+ the common picture: cold nights paint them'
				],
				scene: {
					entities: {
						...tag(280, 30, 240),
						...leaf('L', 170, 210, 0.9, { chl: 1, car: 1 }),
						arr: segment(290, 210, 500, 210, { tone: 'blue', width: 4, arrow: 'end' }),
						arrT: text(395, 186, 'cold nights?', { size: 17, tone: 'blue' }),
						...leaf('A', 620, 210, 0.9, { chl: 0, car: 1, anth: 0.5 }),
						sT: text(170, 370, 'summer', { size: 16 }),
						aT: text(620, 370, 'autumn', { size: 16 }),
						q: text(400, 412, 'What made the colours?', { size: 18 })
					}
				}
			},
			{
				short: 'Hidden yellow',
				chapter: 'insight',
				title: 'The yellow was there all summer',
				body: [
					'<b>Autumn yellows and oranges are carotenoids that were in the leaf all summer, hidden under green chlorophyll; the tree breaks the chlorophyll down before it drops the leaf, and the yellow shows through.</b>',
					'Many reds are different: they are <b>anthocyanins</b>, made new in autumn. In this picture the three pigments are shown as separate layers; in a real leaf they sit in the same cells.'
				],
				changes: ['− the cold-nights arrow', '+ the three pigments, one leaf each'],
				scene: { entities: three() }
			},
			{
				short: 'Take the green',
				chapter: 'explore',
				title: 'Take the green away',
				body: [
					'In summer a leaf holds several times more chlorophyll than carotenoids, so green wins. Slide the chlorophyll down, as the tree breaks it down.',
					'The carotenoids are broken down more slowly. With the green gone, the yellow and orange they always had is what is left to see.'
				],
				changes: [
					'− the three leaves',
					'+ one leaf and its pigments',
					'+ slider: chlorophyll left'
				],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'c', label: 'Chlorophyll left (%)', min: 0, max: 100, step: 10, value: 100 }
					]
				},
				scene: fade(100).scene,
				live: (v) => fade(Math.min(100, Math.max(0, Math.round(Number(v.c) || 0))))
			},
			{
				short: 'Saving nitrogen',
				chapter: 'explore',
				title: 'Why the tree takes the green back',
				body: [
					'A leaf’s chloroplasts hold most of its nitrogen, in the proteins that catch light and fix carbon. Before the leaf falls, the tree takes those proteins apart and moves the nitrogen, phosphorus and other nutrients into its twigs, trunk and roots for next spring. On average, about half of a leaf’s nitrogen is recovered.',
					'Chlorophyll is broken down first, into harmless products, because loose chlorophyll in sunlight damages cells. Then an <b>abscission layer</b> forms at the base of the leaf stalk, and the leaf snaps off.'
				],
				changes: ['− the bars', '+ a twig with its leaf', '+ nutrients moving out of the leaf'],
				scene: {
					entities: {
						twig: segment(40, 370, 760, 330, { tone: 'accent', width: 14 }),
						...leaf('A', 300, 160, 0.8, { chl: 0.15, car: 1 }),
						stalk: segment(300, 260, 300, 350, { tone: 'ink', width: 4 }),
						abs: rect(286, 328, 28, 9, { tone: 'error', fill: 0.7, width: 1 }),
						absL: segment(318, 330, 444, 262, { tone: 'error', width: 1.5 }),
						absT: text(450, 256, 'abscission layer forms here', {
							size: 15,
							tone: 'error',
							anchor: 'start'
						}),
						nut: segment(262, 190, 262, 336, { tone: 'given', width: 4, arrow: 'end' }),
						nutT: text(248, 270, 'nitrogen, phosphorus…', {
							size: 15,
							tone: 'given',
							anchor: 'end'
						}),
						store: segment(250, 392, 70, 404, { tone: 'given', width: 4, arrow: 'end' }),
						storeT: text(170, 424, 'stored for next spring', { size: 15, tone: 'given' }),
						card: panel(
							470,
							60,
							300,
							['about half of the leaf’s', 'nitrogen is pulled back', '(on average, across trees)'],
							{
								title: 'Recycling',
								size: 16
							}
						)
					}
				}
			},
			{
				short: 'Yellow, red, brown',
				chapter: 'explore',
				title: 'Yellow, red or brown',
				body: [
					'Switch between trees. Yellow trees only uncover what they had. Red trees, such as red maples, also build <b>anthocyanins</b> in the sap of their leaf cells from sugars, right when the leaf is dying. A leading idea, still debated, is that they work as a sunscreen while the nutrients are pulled back.',
					'Browns are <b>tannins</b>, left in the dead cells once the other pigments are gone.'
				],
				changes: ['− the twig', '+ toggle: a yellow, red or brown tree'],
				interact: {
					kind: 'toggle',
					key: 'k',
					label: 'Tree',
					value: 'yellow',
					options: [
						{ value: 'yellow', label: 'Yellow' },
						{ value: 'red', label: 'Red' },
						{ value: 'brown', label: 'Brown' }
					]
				},
				scene: kinds('yellow').scene,
				live: (v) => {
					const k = String(v.k);
					return kinds(k === 'red' || k === 'brown' ? k : 'yellow');
				}
			},
			{
				short: 'Set by daylight',
				chapter: 'insight',
				title: 'The calendar is the length of the day',
				body: [
					'What starts the change? In Srinagar the day shrinks from about 14½ hours in June to about 10 in December, and the chinars turn in October and November. Shortening days, sensed by the leaves, are a major trigger; temperature and drought then speed it up or slow it down.',
					'In a study of aspens in northern Sweden, the leaves began breaking down chlorophyll at about the same date in each year of the study, whatever the weather. In much of India, many trees such as teak drop their leaves in the dry season instead, set off mainly by drought.'
				],
				changes: ['− the leaf', '+ day length through the year in Srinagar'],
				scene: { entities: graph() }
			},
			{
				short: 'Cold isn’t the brush',
				chapter: 'insight',
				title: 'What this does NOT say',
				body: [
					'The cold does not make the yellow: it was there all summer. A hard frost early in autumn can even kill leaves before they colour, so they turn brown and fall dull.',
					'Weather does matter for the reds: sunny days and cool, not freezing, nights leave more sugar in the leaf for anthocyanins. And leaves do not simply die and drop: the tree cuts them loose with an abscission layer and seals the scar.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: cold paints the leaves. Truth: yellows are old pigments uncovered as the tree takes back its chlorophyll; many reds are newly made; shortening days are a major trigger, and the weather tunes the show.'
				},
				changes: ['− the graph', '+ the mix-ups and what is closer to the truth'],
				scene: {
					entities: {
						...tag(40, 60, 340, 'mix-ups'),
						wrong: panel(
							40,
							110,
							340,
							['cold makes the yellow', 'frost brightens the colours', 'leaves just die and fall'],
							{
								title: 'Not quite',
								size: 17
							}
						),
						rightBox: rect(420, 60, 340, 34, { tone: 'result', fill: 0.08, width: 2 }),
						rightT: text(590, 77, 'closer to the truth', { size: 16, tone: 'result' }),
						right: panel(
							420,
							110,
							340,
							[
								'yellow was there all summer',
								'an early hard frost browns them',
								'the tree cuts them loose'
							],
							{ title: 'True', size: 17 }
						),
						bottom: text(400, 330, 'cool, sunny weather can brighten the reds', { size: 16 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Yellow and orange <b>carotenoids</b> are in the leaf all summer, hidden by green <b>chlorophyll</b>.</li><li>Before a leaf falls, the tree breaks down its chlorophyll and pulls back nutrients such as nitrogen, about half on average; the yellow shows.</li><li>Many reds are <b>anthocyanins</b>, made new in autumn; browns are <b>tannins</b>.</li><li>Shortening days are a major trigger; weather changes the timing and the brightness.</li></ul>'
				],
				changes: ['− the mix-ups', '+ the three pigments again'],
				scene: { entities: three() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'After a mild autumn with no cold nights at all, a birch still turns yellow. Why?',
				choices: [
					{ text: 'Warm weather makes a new yellow pigment' },
					{ text: 'The tree is diseased' },
					{
						text: 'Its yellow carotenoids were there all summer and show once the chlorophyll is broken down',
						correct: true
					}
				],
				explain:
					'Yellow does not need cold: it is uncovered when the tree takes back its chlorophyll, which day length helps to time.'
			},
			{
				kind: 'choice',
				question: 'Why does a tree break down the chlorophyll in its leaves before dropping them?',
				choices: [
					{ text: 'Because chlorophyll freezes in the cold' },
					{ text: 'To recover nitrogen and other nutrients for next year', correct: true },
					{ text: 'To make the leaves lighter so they fall' },
					{ text: 'To make room for the red pigment' }
				],
				explain:
					'The leaf’s light-catching machinery holds much of its nitrogen; the tree takes it apart and stores the nutrients before shedding the leaf.'
			},
			{
				kind: 'choice',
				question: 'Which autumn pigment is mostly made new in the leaf in autumn?',
				choices: [
					{ text: 'Anthocyanin, the red', correct: true },
					{ text: 'Carotene, the orange' },
					{ text: 'Chlorophyll, the green' }
				],
				explain:
					'Carotenoids were present all summer; many trees make red anthocyanins from sugars as the leaf ages in autumn.'
			}
		]
	}
};

export default study;
