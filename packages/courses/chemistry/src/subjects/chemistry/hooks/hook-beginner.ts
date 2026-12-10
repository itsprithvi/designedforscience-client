import type { Entity, Tone } from '@dfs/engine';
import { burner, element, glass, molecule } from '@dfs/kit-chem-2d';
import { card, circle, group, panel, polygon, rect, text, vector } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-beginner.md
 * The kit has no balance, so the digital top-pan balance is built from
 * rects. The steel wool is a tangle of open polygons; a dark copy fades in
 * (alpha) as it burns. The atom zoom is ONE molecule of 14 atoms (6 Fe, then
 * 4 O2 as atoms 6–13): burning changes its xy and bond orders, so oxygen
 * atoms slide from the air into the gaps between the iron atoms.
 */

type Entities = Record<string, Entity>;

// ---- Chemistry -------------------------------------------------------------

const FE = Number(element('Fe')!.mass); // 55.8
const O = Number(element('O')!.mass); // 16.0
const IRON_G = 10.0;
/** 3 Fe → Fe3O4: 3 × 55.8 = 167.4 and 167.4 + 4 × 16.0 = 231.4. */
const FE3 = 3 * FE;
const FE3O4 = FE3 + 4 * O;
const OXIDE_G = (IRON_G * FE3O4) / FE3; // 13.82 g
const GAIN_G = OXIDE_G - IRON_G; // 3.82 g

const readingAt = (pct: number) => IRON_G + (GAIN_G * pct) / 100;
const fmtG = (g: number) => `${g.toFixed(2)} g`;
const metricsAt = (pct: number) => ({
	reading: fmtG(readingAt(pct)),
	burned: `${pct} %`,
	oxygen: `${((GAIN_G * pct) / 100).toFixed(1)} g`
});

const START = metricsAt(0);
const DONE = metricsAt(100);

// ---- Balance and steel wool ------------------------------------------------

const BX = 250; // balance centre
const PAN_TOP = 328;

function balance(reading: string): Entities {
	return {
		balBody: rect(BX - 110, 352, 220, 48, { tone: 'muted', fill: 0.3, width: 2 }),
		balDisp: rect(BX - 58, 361, 116, 32, { tone: 'teal', fill: 0.18, width: 1.6 }),
		balText: text(BX, 377, reading, { size: 18 }),
		balStem: rect(BX - 8, 336, 16, 16, { tone: 'muted', fill: 0.5, width: 1.6 }),
		balPan: rect(BX - 90, PAN_TOP, 180, 8, { tone: 'ink', fill: 0.6, width: 1.6 })
	};
}

const safety = (): Entities => ({
	safety: text(BX, 422, 'heatproof mat · goggles · an adult', {
		size: 14,
		tone: 'muted',
		bold: false
	})
});

/** One scribbled loop of wire, deterministic. */
function scribble(k: number): number[] {
	const pts: number[] = [];
	for (let t = 0; t <= 22; t++) {
		const a = t * 0.85 + k * 1.3;
		const rx = 54 * (0.55 + 0.45 * Math.abs(Math.sin(t * 1.7 + k)));
		const ry = 19 * (0.55 + 0.45 * Math.abs(Math.cos(t * 1.3 + k * 2)));
		pts.push(
			Number((BX + rx * Math.cos(a)).toFixed(1)),
			Number((294 + ry * Math.sin(a)).toFixed(1))
		);
	}
	return pts;
}

/** Mat plus wool; `dark` 0–1 fades in the burned (dark) copy. */
function wool(dark: number): Entities {
	const out: Entities = {
		mat: rect(BX - 72, PAN_TOP - 10, 144, 10, { tone: 'accent', fill: 0.5, width: 1.6 })
	};
	for (let k = 0; k < 5; k++) {
		const pts = scribble(k);
		out[`wool${k}`] = polygon(pts, { open: true, tone: 'muted', width: 2 });
		out[`burnt${k}`] = polygon(pts, { open: true, tone: 'ink', width: 2.2, alpha: dark });
	}
	return out;
}

// ---- Atom zoom -------------------------------------------------------------

const ZX = 590;
const ZY = 215;

/** Iron atoms in two rows (local units). */
const FE_XY = [-60, -10, 0, -10, 60, -10, -60, 60, 0, 60, 60, 60];
/** Each O2 molecule in the air: centre of the pair. */
const O2_AIR: [number, number][] = [
	[-75, -80],
	[0, -102],
	[75, -80],
	[0, -60]
];
/** Where each molecule's two O atoms end up, between the iron atoms. */
const O_JOINED: [number, number, number, number][] = [
	[-30, -45, -90, 25],
	[30, -45, 90, 25],
	[-30, 25, -30, 95],
	[30, 25, 30, 95]
];

/** The zoom with `joined` (0–4) oxygen molecules locked into the iron. */
function atoms(joined: number): Entities {
	const xy = [...FE_XY];
	const bonds: number[] = [];
	O2_AIR.forEach(([cx, cy], j) => {
		const a = 6 + 2 * j;
		if (j < joined) {
			const [x1, y1, x2, y2] = O_JOINED[j]!;
			xy.push(x1, y1, x2, y2);
			bonds.push(a, a + 1, 0);
		} else {
			xy.push(cx - 13, cy, cx + 13, cy);
			bonds.push(a, a + 1, 2);
		}
	});
	return {
		zoom: circle(ZX, ZY, 150, { tone: 'muted' }),
		atoms: molecule(
			ZX,
			ZY,
			{
				els: ['Fe', 'Fe', 'Fe', 'Fe', 'Fe', 'Fe', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O'],
				xy,
				bonds
			},
			{ mode: 'ball', r: 14 }
		)
	};
}

const zoomLabel = (s: string): Entities => ({ zoomL: text(ZX, 392, s, { size: 16 }) });

// ---- Steps 1–3 -------------------------------------------------------------

const woolScene = (pct: number): Entities => ({
	...balance(fmtG(readingAt(pct))),
	...wool(pct / 100),
	...safety()
});

const question = (): Entities => ({
	q: text(600, 170, 'Reading after burning?', { size: 26, tone: 'unknown' }),
	qMark: text(600, 240, '?', { size: 56, tone: 'unknown' }),
	before: text(600, 305, `before: ${fmtG(IRON_G)}`, { size: 18, bold: false })
});

const CHOICES = ['Goes down', 'Stays the same', 'Goes up', 'Drops to almost zero'];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		out[`ans${i}`] = card(600, 135 + i * 66, c, {
			w: 280,
			h: 50,
			size: 17,
			tone: revealed ? (i === 2 ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

function burnScene(pct: number): Entities {
	return {
		...woolScene(pct),
		...atoms(Math.round((4 * pct) / 100)),
		...zoomLabel('atoms (a model): iron + oxygen')
	};
}

// ---- Step 4: candle ----------------------------------------------------------

function candleScene(sealed: boolean): Entities {
	const out: Entities = {
		...balance(sealed ? '250.00 g' : '19.00 g'),
		...safety(),
		candle: burner('candle', BX, PAN_TOP, { flame: 1 }),
		co2: molecule(sealed ? BX - 32 : BX - 75, sealed ? 172 : 140, 'carbon-dioxide', {
			mode: 'ball',
			r: 11,
			spread: 0.55
		}),
		h2o: molecule(sealed ? BX + 42 : BX + 75, sealed ? 200 : 165, 'water', {
			mode: 'ball',
			r: 11,
			spread: 0.6
		}),
		before: text(600, 130, `before: ${sealed ? '250.00 g' : '20.00 g'}`, {
			size: 20,
			bold: false
		}),
		after: text(600, 170, `after: ${sealed ? '250.00 g' : '19.00 g'}`, {
			size: 20,
			tone: sealed ? 'result' : 'error'
		}),
		why1: text(600, 240, sealed ? 'nothing gets in or out' : '$\\ce{CO2}$ and $\\ce{H2O}$ gases', {
			size: 18
		}),
		why2: text(600, 272, sealed ? 'total mass stays the same' : 'escape into the room', {
			size: 18
		})
	};
	if (sealed) out.jar = glass('jar', BX, PAN_TOP, { w: 150, h: 190, stopper: true });
	else {
		out.up = vector(
			{ x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 },
			[BX, 200],
			[BX, 105],
			{ tone: 'muted', width: 2.5 }
		);
		out.upL = text(BX, 80, 'gases rise away', { size: 15, tone: 'muted' });
	}
	return out;
}

// ---- Step 5: the sums --------------------------------------------------------

const sumsScene = (): Entities => ({
	...atoms(4),
	...zoomLabel('6 Fe + 8 O atoms: two lots of $\\ce{Fe3O4}$'),
	work: panel(
		30,
		60,
		380,
		[
			'$\\ce{3Fe + 2O2 -> Fe3O4}$',
			`3 Fe: 3 × ${FE.toFixed(1)} = ${FE3.toFixed(1)}`,
			`$\\ce{Fe3O4}$: ${FE3.toFixed(1)} + 4 × ${O.toFixed(1)} = ${FE3O4.toFixed(1)}`,
			`${IRON_G.toFixed(1)} g × ${FE3O4.toFixed(1)} ÷ ${FE3.toFixed(1)} = ${OXIDE_G.toFixed(1)} g`,
			`oxygen gained: ${OXIDE_G.toFixed(1)} − ${IRON_G.toFixed(1)} = ${GAIN_G.toFixed(1)} g`
		],
		{ size: 17, lineH: 42 }
	),
	sum1: text(220, 345, 'iron + oxygen = iron oxide', { size: 18, tone: 'result' }),
	sum2: text(
		220,
		380,
		`${IRON_G.toFixed(1)} g + ${GAIN_G.toFixed(1)} g = ${OXIDE_G.toFixed(1)} g`,
		{ size: 18, tone: 'result' }
	)
});

// ---- Step 6: module cards ----------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 176;
	const h = 170;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 64 + i * 22, t, { size: 16 });
	});
	const hy = top + 64 + title.length * 22 + 14;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 15, bold: false });
	});
	return out;
}

const ROW1 = [118, 306, 494, 682];
const ROW2 = [212, 400, 588];

const recapScene = (): Entities => ({
	...moduleCard(
		'm00',
		ROW1[0]!,
		30,
		'given',
		'00',
		['What things', 'are made of'],
		['particles and', 'mixtures']
	),
	...moduleCard(
		'm01',
		ROW1[1]!,
		30,
		'result',
		'01',
		['Atoms and', 'elements'],
		['inside the atom']
	),
	...moduleCard('m02', ROW1[2]!, 30, 'unknown', '02', ['The periodic', 'table'], []),
	...moduleCard('m03', ROW1[3]!, 30, 'accent', '03', ['Chemical', 'bonding'], []),
	...moduleCard('m04', ROW2[0]!, 230, 'blue', '04', ['Reactions and', 'equations'], []),
	...moduleCard('m05', ROW2[1]!, 230, 'teal', '05', ['Acids, bases', 'and salts'], []),
	...moduleCard('m06', ROW2[2]!, 230, 'given', '06', ['Metals, carbon', 'and the planet'], [])
});

// ---- Lesson ------------------------------------------------------------------

const lesson: LessonInput = {
	id: 'hook-beginner',
	title: 'The steel wool that gets heavier',
	summary: 'Steel wool on a balance is set alight. Does the reading go up, down or stay the same?',
	level: 'beginner',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'reading', label: 'Reading' },
		{ key: 'burned', label: 'Burned' },
		{ key: 'oxygen', label: 'Oxygen' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Steel wool on a balance',
			body: [
				`A pad of <b>steel wool</b> (thin threads of iron) sits on a heatproof mat on a balance. The balance reads <b>${fmtG(IRON_G)}</b>.`,
				'Now it is set alight. It glows orange and slowly turns dark. (Safely: on a heatproof mat, wearing goggles, with an adult, away from anything that can catch fire.) When it has finished, what does the balance read?'
			],
			changes: ['+ balance', '+ mat and steel wool', '+ question'],
			metrics: START,
			scene: { entities: { ...woolScene(0), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Up, down or the same?',
			body: ['Think about paper or wood burning in a fire. Now make a guess for the steel wool.'],
			revealBody: [
				'It <b>goes up</b>. Burning needs oxygen from the air, and that oxygen joins the iron. Drag the slider to burn it bit by bit.'
			],
			changes: ['+ answer cards'],
			metrics: START,
			predict: {
				question: 'After burning, the balance reading…',
				choices: [
					{
						text: 'Goes down: some of the iron burns away',
						hint: "Burning paper seems to vanish. But iron isn't a gas, and nothing flies off the steel wool. Could something be joining it instead?"
					},
					{
						text: 'Stays the same: only the colour changes',
						hint: 'A new dark substance forms, so this is a chemical change. Ask where the burning needs something from.'
					},
					{ text: 'Goes up', correct: true },
					{
						text: 'Drops to almost zero, like smoke',
						hint: 'The pad is still there after burning: dark and crumbly, but the same size.'
					}
				]
			},
			scene: {
				entities: {
					...woolScene(0),
					q: text(600, 62, 'After burning, the reading…', { size: 22, tone: 'unknown' }),
					...answerCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...woolScene(0),
									q: text(600, 62, 'It goes up!', { size: 22, tone: 'result' }),
									...answerCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Burn it',
			chapter: 'explore',
			title: 'Oxygen moves in',
			body: [
				'Drag the slider to burn more of the iron. Watch the zoom: <b>oxygen molecules from the air</b> split up and their atoms lock in between the iron atoms. The new substance is <b>iron oxide</b>.',
				`Every oxygen atom that joins adds its mass, so the reading climbs. Fully burned, ${IRON_G.toFixed(1)} g of iron would become about <b>${OXIDE_G.toFixed(1)} g</b> of iron oxide.`
			],
			changes: ['+ slider', '+ zoom circle with atoms', '− answer cards'],
			metrics: START,
			interact: {
				kind: 'slider',
				controls: [{ key: 'pct', label: 'Burned (%)', min: 0, max: 100, step: 5, value: 0 }]
			},
			scene: { entities: burnScene(0) },
			live: (v) => {
				const pct = Math.min(100, Math.max(0, Math.round(Number(v.pct) / 5) * 5));
				return { scene: { entities: burnScene(pct) }, metrics: metricsAt(pct) };
			}
		},
		{
			short: 'But candles shrink',
			chapter: 'insight',
			title: 'Where did the candle go?',
			body: [
				'A burning candle does seem to get lighter. Its wax reacts with oxygen too, but the products are <b>carbon dioxide and water vapour</b>: gases that float away into the room.',
				'Now burn a candle inside a <b>sealed jar</b>, until the flame goes out. Nothing can get in or out, and the reading does not change at all.'
			],
			callout: {
				kind: 'warn',
				text: '"Mass is lost when things burn" is a trap. Atoms are never destroyed. In open air, gases can carry atoms away (the candle) or bring them in (the iron). Weigh everything, in a sealed jar, and the total stays exactly the same.'
			},
			changes: ['− zoom', '− steel wool', '+ candle', '+ escaping gas molecules', '+ toggle'],
			metrics: { reading: '19.00 g', burned: '—', oxygen: '—' },
			interact: {
				kind: 'toggle',
				key: 'setup',
				label: 'Candle',
				value: 'open',
				options: [
					{ value: 'open', label: 'Open air' },
					{ value: 'sealed', label: 'Sealed jar' }
				]
			},
			scene: { entities: candleScene(false) },
			live: (v) => {
				const sealed = String(v.setup) === 'sealed';
				return {
					scene: { entities: candleScene(sealed) },
					metrics: { reading: sealed ? '250.00 g' : '19.00 g', burned: '—', oxygen: '—' }
				};
			}
		},
		{
			short: 'Counting the oxygen',
			chapter: 'derive',
			title: `Where the extra ${GAIN_G.toFixed(1)} g came from`,
			body: [
				`Iron burns to an oxide, $\\ce{Fe3O4}$: every 3 iron atoms collect 4 oxygen atoms. Using the masses of the atoms (Fe = ${FE.toFixed(1)}, O = ${O.toFixed(1)}), ${FE3.toFixed(1)} g of iron becomes ${FE3O4.toFixed(1)} g of oxide.`,
				`So ${IRON_G.toFixed(1)} g of iron becomes <b>${OXIDE_G.toFixed(1)} g</b>. The extra ${GAIN_G.toFixed(1)} g is exactly the mass of oxygen taken from the air: <b>mass of iron + mass of oxygen = mass of iron oxide</b>.`
			],
			changes: ['− balance and candle', '+ zoom (fully burned)', '+ panel'],
			metrics: DONE,
			scene: { entities: sumsScene() }
		},
		{
			short: 'Your Beginner path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just followed atoms through a reaction: from the air into a solid, and from a candle into the air. That is what chemistry does, and the Beginner layer teaches each part properly: particles, atoms, the periodic table, bonds, equations, acids and metals.',
				'<b>Atoms are never lost. Follow them and the surprises make sense.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with what chemistry is: what stuff is made of and how it changes.'
			},
			changes: ['− panel', '− zoom', '+ module cards'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	]
};

export default lesson;
