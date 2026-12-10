import type { Entity } from '@dfs/engine';
import { circle, counter, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/09-metallic-bonding.md
 * Module style: metal atoms and positive ions are `accent`, their electrons
 * crosses (two short accent segments, the size the atom kit uses). A metal is
 * a 4 × 6 grid of sodium, 72 apart: as atoms each has a faint shell ring with
 * one cross on it; in the metal the ring fades, the core shows "+", and each
 * electron moves into a gap between ions, inside a pale blue "sea".
 *
 * Numbers: 24 Na⁺ (+24) and 24 electrons (−24): overall 0. Melting / boiling
 * points (°C): Na 98 / 883, Mg 650 / 1090, Al 660 / 2519; Hg −39, Fe 1538,
 * W 3422.
 */

type Entities = Record<string, Entity>;

const ROWS = 4;
const COLS = 6;
const GAP = 72;
const X0 = 100;
const Y0 = 120;
const ix = (c: number) => X0 + c * GAP;
const iy = (r: number) => Y0 + r * GAP;
/** Small fixed wobble so the sea doesn't look like a grid. */
const JIT: [number, number][] = [
	[6, -8],
	[-9, 4],
	[3, 9],
	[-5, -6],
	[10, 2],
	[-7, 8],
	[2, -10],
	[8, 7]
];

function cross(id: string, x: number, y: number, tone: 'accent' | 'blue' = 'accent'): Entities {
	const s = 5.5;
	return {
		[`${id}a`]: segment(x - s, y - s, x + s, y + s, { tone, width: 2.6 }),
		[`${id}b`]: segment(x - s, y + s, x + s, y - s, { tone, width: 2.6 })
	};
}

interface MetalOpts {
	metal: boolean;
	/** Electrons drift right by this much (a current). */
	drift?: number;
	/** Top two rows slide right by this much. */
	push?: number;
	/** Show the sea. */
	sea?: boolean;
}

function grid({ metal, drift = 0, push = 0, sea = true }: MetalOpts): Entities {
	const out: Entities = {
		seaT: rect(X0 - 36 + push, Y0 - 52, COLS * GAP + 16, 2 * GAP + 16, {
			tone: 'blue',
			fill: 0.1,
			width: 0,
			alpha: metal && sea ? 1 : 0
		}),
		seaB: rect(X0 - 36, Y0 - 36 + 2 * GAP, COLS * GAP + 16, 2 * GAP, {
			tone: 'blue',
			fill: 0.1,
			width: 0,
			alpha: metal && sea ? 1 : 0
		})
	};
	for (let r = 0; r < ROWS; r++)
		for (let c = 0; c < COLS; c++) {
			const k = r * COLS + c;
			const dx = r < 2 ? push : 0;
			const x = ix(c) + dx;
			const y = iy(r);
			out[`ring${k}`] = circle(x, y, 30, { tone: 'muted', alpha: metal ? 0 : 1 });
			out[`ion${k}`] = counter(x, y, { r: 17, tone: 'accent', text: metal ? '+' : 'Na' });
			const [jx, jy] = JIT[k % JIT.length]!;
			const ex = metal ? x + GAP / 2 + jx * 0.8 + drift : x + 21;
			const ey = metal ? y - GAP / 2 + jy * 0.8 : y - 21;
			Object.assign(out, cross(`e${k}`, ex, ey));
		}
	return out;
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
function seaScene(metal: boolean) {
	return {
		scene: {
			entities: {
				...grid({ metal }),
				t1: text(650, 140, metal ? 'in a metal' : 'separate atoms', { size: 22 }),
				t2: text(650, 185, metal ? 'outer electrons let go' : '1 outer electron each', {
					size: 17,
					tone: 'muted'
				}),
				t3: text(650, 225, metal ? 'positive ions, +' : 'sodium atoms, Na', { size: 17 }),
				t4: text(650, 265, metal ? 'sea of electrons, ×' : 'electron on shell, ×', {
					size: 17,
					tone: metal ? 'blue' : 'accent'
				})
			}
		},
		metrics: metal
			? { ion: '+1', free: 1, total: 0, mp: '?' }
			: { ion: '0 (atoms)', free: 0, total: 0, mp: '?' }
	};
}

// ── Step 3 ──────────────────────────────────────────────────────────────────
function holdScene(revealed: boolean): Entities {
	const out: Entities = {
		...grid({ metal: true }),
		q: text(650, 170, revealed ? 'every ion pulls' : 'What holds', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		q2: text(650, 205, revealed ? 'on the electrons' : 'it together?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		// Arrows from one ion (row 1, col 2) to the four electrons around it.
		const [x, y] = [ix(2), iy(1)];
		[
			[0, 0],
			[-1, 0],
			[0, 1],
			[-1, 1]
		].forEach(([dc, dr], i) => {
			const k = (1 + dr!) * COLS + (2 + dc!);
			const [jx, jy] = JIT[k % JIT.length]!;
			const ex = ix(2 + dc!) + GAP / 2 + jx * 0.8;
			const ey = iy(1 + dr!) - GAP / 2 + jy * 0.8;
			const d = Math.hypot(ex - x, ey - y);
			out[`pull${i}`] = segment(
				x + ((ex - x) / d) * 19,
				y + ((ey - y) / d) * 19,
				ex - ((ex - x) / d) * 9,
				ey - ((ey - y) / d) * 9,
				{ tone: 'result', width: 2, arrow: 'end' }
			);
		});
		out.q3 = text(650, 260, 'metallic bond', { size: 18, tone: 'muted' });
	}
	return out;
}

// ── Step 4: a current ───────────────────────────────────────────────────────
function currentScene(on: boolean) {
	const out: Entities = {
		...grid({ metal: true, drift: on ? 14 : 0 }),
		wl: polygon([64, 228, 36, 228, 36, 410, 290, 410], {
			open: true,
			tone: 'ink',
			width: 2,
			alpha: on ? 1 : 0
		}),
		wr: polygon([512, 228, 560, 228, 560, 410, 310, 410], {
			open: true,
			tone: 'ink',
			width: 2,
			alpha: on ? 1 : 0
		}),
		batL: segment(292, 392, 292, 428, { width: 3, alpha: on ? 1 : 0 }),
		batS: segment(308, 400, 308, 420, { width: 5, alpha: on ? 1 : 0 }),
		t1: text(660, 110, on ? 'battery connected' : 'no battery', { size: 20 }),
		t2: text(660, 148, on ? 'electrons drift to +' : 'electrons wander', {
			size: 17,
			tone: on ? 'result' : 'muted'
		}),
		t3: text(660, 182, on ? 'ions stay in place' : 'no overall flow', { size: 17, tone: 'muted' })
	};
	if (on) {
		out.minus = text(36, 205, '−', { size: 22 });
		out.plus = text(560, 205, '+', { size: 22 });
		out.flow = segment(190, 50, 390, 50, { tone: 'blue', width: 2.5, arrow: 'end' });
		out.flowL = text(290, 28, 'electrons flow', { size: 16, tone: 'blue' });
	}
	return {
		scene: { entities: out },
		metrics: { ion: '+1', free: 1, total: 0, mp: '?' }
	};
}

// ── Step 5: hammering ───────────────────────────────────────────────────────
function pushScene(p: number) {
	const push = p * GAP;
	return {
		scene: {
			entities: {
				...grid({ metal: true, push }),
				hit: segment(20, 156, 58, 156, { tone: 'ink', width: 3, arrow: 'end' }),
				hitL: text(39, 130, 'push', { size: 16 }),
				t1: text(650, 300, p > 0 ? 'layers slid' : 'push the top layers', { size: 19 }),
				t2: text(650, 340, p > 0 ? 'ions still in a sea' : 'ions in a sea', {
					size: 17,
					tone: 'muted'
				}),
				t3: text(650, 380, p > 0 ? 'bends, does not break' : '', {
					size: 17,
					tone: 'result'
				})
			}
		},
		metrics: { ion: '+1', free: 1, total: 0, mp: '?' }
	};
}

// ── Step 7: a range of melting points ───────────────────────────────────────
const MELT: [string, number][] = [
	['mercury, Hg', -39],
	['sodium, Na', 98],
	['iron, Fe', 1538],
	['tungsten, W', 3422]
];
function meltScene(): Entities {
	const k = 400 / 3422;
	const out: Entities = {
		axis: segment(250, 90, 250, 330, { width: 1.5 })
	};
	MELT.forEach(([name, t], i) => {
		const y = 110 + i * 60;
		out[`m${i}`] = text(238, y + 15, name, { size: 17, anchor: 'end' });
		const w = Math.max(3, Math.abs(t) * k);
		out[`b${i}`] = rect(t < 0 ? 250 - w : 250, y, w, 30, {
			tone: i === 3 ? 'accent' : 'blue',
			fill: 0.55
		});
		out[`v${i}`] = text(
			250 + Math.max(0, t) * k + 12,
			y + 15,
			`${t < 0 ? '−' : ''}${Math.abs(t)} °C`,
			{
				size: 17,
				anchor: 'start'
			}
		);
	});
	out.note = text(400, 385, 'all have a sea of electrons; the pull differs', {
		size: 18,
		tone: 'result'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'metallic-bonding',
	title: 'Metallic bonding: a sea of electrons',
	summary:
		'Silver can be beaten into varak thinner than paper, while a salt crystal shatters. One picture, ions in a sea of electrons, explains why metals bend, shine and conduct.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['why-atoms-bond', 'metals-and-non-metals'],
	metrics: [
		{ key: 'ion', label: 'Ion charge' },
		{ key: 'free', label: 'Free electrons per atom' },
		{ key: 'total', label: 'Overall charge' },
		{ key: 'mp', label: 'Melting point' }
	],
	goals: [
		{
			text: 'Describe a metal as positive ions in a sea of delocalised electrons',
			step: 2
		},
		{
			text: 'Explain the metallic bond as the pull between the ions and the electrons',
			step: 3
		},
		{ text: 'Explain why metals conduct electricity and heat', step: 4 },
		{ text: 'Explain why metals bend and can be hammered into shape', step: 5 },
		{ text: 'Explain why more outer electrons make a stronger metallic bond', step: 6 }
	],
	steps: [
		{
			short: 'Bend or shatter',
			chapter: 'problem',
			title: 'Why does silver flatten when salt shatters?',
			body: [
				'Sweet-makers beat silver into <b>varak</b>, a foil far thinner than paper, without it breaking. Hit a salt crystal with a hammer and it <b>shatters</b> into pieces.',
				'Both are giant structures of tightly packed particles. Why does one squash flat and the other break? And why does silver conduct electricity when solid salt does not?'
			],
			callout: {
				kind: 'concept',
				text: 'The ionic lattices lesson showed why salt shatters: a push lines up ions of the same charge, and they push apart.'
			},
			changes: ['+ silver beaten into foil', '+ a salt crystal shattering', '+ the question'],
			metrics: { ion: '?', free: '?', total: '?', mp: '?' },
			scene: {
				entities: {
					bar: rect(70, 170, 90, 40, { tone: 'muted', fill: 0.45 }),
					beat: segment(175, 190, 225, 190, { width: 2.5, arrow: 'end' }),
					foil: rect(240, 186, 150, 6, { tone: 'muted', fill: 0.35 }),
					sL: text(230, 250, 'silver: beaten into varak', { size: 18 }),
					sN: text(230, 280, 'bends and flattens', { size: 16, tone: 'muted' }),
					cube: rect(500, 165, 50, 50, { tone: 'blue', fill: 0.25 }),
					hitS: segment(565, 190, 610, 190, { width: 2.5, arrow: 'end' }),
					c1: polygon([630, 170, 655, 165, 650, 190, 628, 192], { tone: 'blue', fill: 0.25 }),
					c2: polygon([665, 175, 690, 182, 682, 205, 660, 198], { tone: 'blue', fill: 0.25 }),
					c3: polygon([632, 205, 652, 208, 646, 226, 628, 222], { tone: 'blue', fill: 0.25 }),
					cL: text(600, 250, 'salt crystal: shatters', { size: 18 }),
					cN: text(600, 280, 'breaks into pieces', { size: 16, tone: 'muted' }),
					q: text(400, 370, 'What holds a metal together, and why does it bend?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'A sea of electrons',
			chapter: 'explore',
			title: 'Metal atoms let go of their outer electrons',
			body: [
				'Switch from separate atoms to a piece of metal. Sodium has <b>1 outer electron</b>, held loosely. Packed together in a metal, every atom lets its outer electron go.',
				'What is left is a grid of <b>positive ions</b> sitting in a <b>sea of electrons</b> that drift between them. These electrons belong to no single atom; they are called <b>delocalised</b> electrons.'
			],
			callout: {
				kind: 'warn',
				text: 'A metal is not charged. There is one free electron for every + charge on the ions: here 24 + charges and 24 electrons, so the overall charge is 0.'
			},
			changes: [
				'− the silver and salt',
				'+ a grid of 24 sodium atoms',
				'+ switch: separate atoms or a metal'
			],
			metrics: seaScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'form',
				value: 'atoms',
				options: [
					{ value: 'atoms', label: 'Separate atoms' },
					{ value: 'metal', label: 'In a metal' }
				]
			},
			scene: seaScene(false).scene,
			live: (v) => seaScene(String(v.form) === 'metal')
		},
		{
			short: 'What holds it?',
			chapter: 'predict',
			title: 'What holds the ions together?',
			body: [
				'The metal is a grid of positive ions in a sea of electrons. Positive ions push each other away. So what holds the metal together?'
			],
			revealBody: [
				'Every positive ion pulls on the negative electrons around it, and every electron is pulled by all the ions near it. This <b>pull between the positive ions and the sea of electrons</b> is the <b>metallic bond</b>.',
				'It acts in every direction through the whole lump, so a metal is a giant structure too.'
			],
			changes: [
				'~ the metal stays',
				'+ the question',
				'+ (after you answer) pulls from one ion to the electrons around it'
			],
			metrics: { ion: '+1', free: 1, total: 0, mp: '?' },
			predict: {
				question: 'A metal is held together by…',
				choices: [
					{
						text: 'covalent bonds: neighbouring atoms share pairs',
						hint: 'Shared pairs stay between two atoms. Here the electrons have left their atoms and move through the whole metal.'
					},
					{
						text: 'ionic bonds between positive and negative sodium ions',
						hint: 'All the ions are the same, $\\ce{Na+}$. There are no negative ions, only free electrons.'
					},
					{
						text: 'the pull between the positive ions and the sea of electrons',
						correct: true
					},
					{
						text: 'nothing: the ions stay where they are put',
						hint: 'Positive ions push each other apart. Without something negative pulling them in, the metal would fly apart.'
					}
				]
			},
			scene: { entities: holdScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: holdScene(true) } } : {})
		},
		{
			short: 'Conducting',
			chapter: 'explore',
			title: 'Why metals conduct',
			body: [
				'Connect a battery. The free electrons are pulled towards the + end, and new electrons flow in from the − end. A flow of charge is an <b>electric current</b>. The ions stay where they are.',
				'The same moving electrons carry <b>heat</b> quickly from the hot end of a metal to the cold end. That is why pans are metal and why a steel spoon in hot tea soon feels hot.'
			],
			callout: {
				kind: 'tip',
				text: 'Copper wires and copper-bottomed pans use the same property: copper’s free electrons carry both current and heat well.'
			},
			changes: ['− the pulls', '+ switch: connect a battery'],
			metrics: { ion: '+1', free: 1, total: 0, mp: '?' },
			interact: {
				kind: 'toggle',
				key: 'bat',
				value: 'off',
				options: [
					{ value: 'off', label: 'No battery' },
					{ value: 'on', label: 'Battery on' }
				]
			},
			scene: currentScene(false).scene,
			live: (v) => currentScene(String(v.bat) === 'on')
		},
		{
			short: 'Hammering',
			chapter: 'explore',
			title: 'Why metals bend instead of breaking',
			body: [
				'Drag the slider to hammer the metal. The top layers of ions slide over the bottom ones. The sea of electrons <b>moves with them</b>, so every ion is still surrounded by electrons and still held.',
				'No ions of the same charge are pushed face to face, as in salt. So a metal can be hammered into sheets (<b>malleable</b>) and pulled into wires (<b>ductile</b>).'
			],
			callout: {
				kind: 'insight',
				text: 'Bending is not breaking. Metallic bonds are strong; they re-form as the layers move. Iron needs 1538 °C to melt.'
			},
			changes: ['− the battery', '+ a hammer push', '+ slider to slide the top layers'],
			metrics: { ion: '+1', free: 1, total: 0, mp: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Push', min: 0, max: 1, step: 0.25, value: 0 }]
			},
			scene: pushScene(0).scene,
			live: (v) => pushScene(Number(v.p))
		},
		{
			short: 'Stronger metals',
			chapter: 'derive',
			title: 'More electrons in the sea, a stronger bond',
			body: [
				'Sodium gives 1 electron per atom to the sea and becomes $\\ce{Na+}$. Magnesium gives 2 and becomes $\\ce{Mg^2+}$; aluminium gives 3 and becomes $\\ce{Al^3+}$.',
				'More charge on each ion and more electrons in the sea mean <b>a stronger pull</b>, so more energy is needed to pull the ions apart. Boiling, which separates the ions completely, shows it best.'
			],
			callout: {
				kind: 'concept',
				text: 'Melting only loosens the grid; the ions still touch the sea. That is why boiling points show the pattern better than melting points.'
			},
			changes: ['− the metal grid', '+ table: three metals of period 3'],
			metrics: { ion: '+1, +2, +3', free: '1, 2, 3', total: 0, mp: '98, 650, 660 °C' },
			scene: {
				entities: {
					tab: table(
						80,
						80,
						[
							['Metal', 'Electrons given', 'Ion', 'Melts', 'Boils'],
							['sodium', '1', '$\\ce{Na+}$', '98 °C', '883 °C'],
							['magnesium', '2', '$\\ce{Mg^2+}$', '650 °C', '1090 °C'],
							['aluminium', '3', '$\\ce{Al^3+}$', '660 °C', '2519 °C']
						],
						{ colW: [150, 170, 100, 105, 115], rowH: 50, size: 17, highlightCol: 4 }
					),
					rule: text(400, 340, 'more electrons in the sea → stronger metallic bond', {
						size: 19,
						tone: 'result'
					}),
					aside: text(400, 380, 'aluminium is also called aluminum', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'A range of metals',
			chapter: 'insight',
			title: 'From liquid mercury to tungsten',
			body: [
				'All metals have the same kind of bond, but its strength varies a lot. Mercury is a liquid at room temperature; it melts at −39 °C. Tungsten melts at 3422 °C, so it was used for the glowing wire in old light bulbs.',
				'Most metals, like iron, have high melting points: their metallic bonds are strong.'
			],
			callout: {
				kind: 'tip',
				text: 'Metals are shiny because their free electrons bounce light straight back. Polished silver and steel act as mirrors.'
			},
			changes: ['− the table', '+ melting points of four metals'],
			metrics: { ion: 'positive', free: '1 or more', total: 0, mp: '−39 to 3422 °C' },
			scene: { entities: meltScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a metal, atoms let go of their outer electrons: <b>positive ions</b> in a <b>sea of delocalised electrons</b>.</li><li>The <b>metallic bond</b> is the pull between the ions and the sea; the metal has no overall charge.</li><li>Free electrons carry current and heat, so metals conduct.</li><li>Layers of ions slide while the sea holds them, so metals are malleable and ductile.</li><li>More electrons in the sea and higher ion charges give stronger metallic bonds.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put ionic, simple molecular, giant covalent and metallic side by side, and identify any substance from its properties.'
			},
			changes: ['− the chart', '+ the metal grid', '+ the rules'],
			metrics: { ion: 'positive', free: 'delocalised', total: 0, mp: 'mostly high' },
			scene: {
				entities: {
					...grid({ metal: true }),
					r1: text(670, 130, 'positive ions', { size: 18 }),
					r2: text(670, 175, 'sea of electrons', { size: 18, tone: 'blue' }),
					r3: text(670, 220, 'conducts', { size: 18 }),
					r4: text(670, 265, 'bends, does not shatter', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What carries the current when a copper wire conducts electricity?',
			choices: [
				{ text: 'Copper ions moving along the wire' },
				{ text: 'Delocalised electrons drifting through the metal', correct: true },
				{ text: 'Copper atoms sliding in layers' },
				{ text: 'Protons in the copper nuclei' }
			],
			explain:
				'The positive ions stay where they are. The sea of free electrons flows, and a flow of charge is a current.'
		},
		{
			kind: 'choice',
			question: 'Which metal has the stronger metallic bond: sodium or magnesium?',
			choices: [
				{ text: 'Sodium, because its atoms are bigger' },
				{ text: 'They are the same, since both are metals' },
				{ text: 'Magnesium, because each atom gives 2 electrons to the sea', correct: true },
				{ text: 'Sodium, because it has 1 outer electron' }
			],
			explain:
				'$\\ce{Mg^2+}$ ions and twice as many electrons in the sea pull together more strongly than $\\ce{Na+}$ ions.'
		}
	]
};

export default lesson;
