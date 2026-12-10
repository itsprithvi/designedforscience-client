import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/11-spin-and-the-periodic-table.md
 * No physics kit yet: the periodic table is `rect` cells with symbol `text`s;
 * the Stern–Gerlach apparatus is rects, a pointed `polygon` pole, a beam
 * `segment` and split `plot` paths; an atom is a nucleus `counter`, dashed
 * `circle` shells and small electron `counter`s; the energy ladder is rows of
 * `rect` boxes holding up/down arrow `segment`s.
 * Stable ids: cells c_<sym>/t_<sym>, nucleus nuc, rings ring1–ring4,
 * electrons e0–e18, ladder boxes b_<sub><i>, arrows a0–a18.
 *
 * Shell n: n² patterns, 2n² electrons (2, 8, 18). Filling 1s 2s 2p 3s 3p 4s 3d:
 * neon 2, 8; sodium 2, 8, 1; argon 2, 8, 8; potassium 2, 8, 8, 1; chlorine 2, 8, 7.
 */

type Entities = Record<string, Entity>;

const SYMBOLS = [
	'H',
	'He',
	'Li',
	'Be',
	'B',
	'C',
	'N',
	'O',
	'F',
	'Ne',
	'Na',
	'Mg',
	'Al',
	'Si',
	'P',
	'S',
	'Cl',
	'Ar',
	'K'
];
const NAMES = [
	'hydrogen',
	'helium',
	'lithium',
	'beryllium',
	'boron',
	'carbon',
	'nitrogen',
	'oxygen',
	'fluorine',
	'neon',
	'sodium',
	'magnesium',
	'aluminium',
	'silicon',
	'phosphorus',
	'sulfur',
	'chlorine',
	'argon',
	'potassium'
];
const sym = (i: number) => SYMBOLS[i] ?? '';
const ROW4 = [
	'K',
	'Ca',
	'Sc',
	'Ti',
	'V',
	'Cr',
	'Mn',
	'Fe',
	'Co',
	'Ni',
	'Cu',
	'Zn',
	'Ga',
	'Ge',
	'As',
	'Se',
	'Br',
	'Kr'
];

// ── the periodic table ──────────────────────────────────────────────────────
const CW = 38;
const CH = 34;
const TX = 58;
const TY = 40;

/** [symbol, column 1–18] for each row. */
function tableRows(rows: number): [string, number][][] {
	const out: [string, number][][] = [
		[
			['H', 1],
			['He', 18]
		]
	];
	for (const start of [2, 10]) {
		const r: [string, number][] = [
			[sym(start), 1],
			[sym(start + 1), 2]
		];
		for (let i = 0; i < 6; i++) r.push([sym(start + 2 + i), 13 + i]);
		out.push(r);
	}
	out.push(ROW4.map((s, i) => [s, i + 1] as [string, number]));
	return out.slice(0, rows);
}

function periodic(rows: number, tones: Record<string, Tone>, byColumn = false): Entities {
	const out: Entities = {};
	const lens = ['2', '8', '8', '18'];
	tableRows(rows).forEach((row, r) => {
		const y = TY + r * CH;
		for (const [s, col] of row) {
			const x = TX + (col - 1) * CW;
			const tone = byColumn ? tones[`col${col}`] : tones[s];
			out[`c_${s}`] = rect(x, y, CW, CH, tone ? { tone, fill: 0.3 } : { fill: 0.06 });
			out[`t_${s}`] = text(x + CW / 2, y + CH / 2, s, { size: 15, w: CW - 4 });
		}
		out[`len${r}`] = text(TX + 18 * CW + 20, y + CH / 2, lens[r] ?? '', {
			size: 15,
			tone: 'muted'
		});
	});
	return out;
}

// ── step 1 ──────────────────────────────────────────────────────────────────
function neonSodium(): Entities {
	return {
		...periodic(3, { Ne: 'teal', Na: 'accent' }),
		neon: panel(
			60,
			175,
			320,
			['glows in neon signs', 'never reacts with anything', 'a lone, lazy gas'],
			{ title: 'Neon: 10 electrons', size: 16, lineH: 30 }
		),
		sodium: panel(
			420,
			175,
			320,
			['glows in orange street lamps', 'fizzes and burns in water', 'kept under oil'],
			{ title: 'Sodium: 11 electrons', size: 16, lineH: 30 }
		),
		q: text(400, 360, 'One more electron. Why such a change?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: Stern–Gerlach ───────────────────────────────────────────────────
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };
const SCREEN_X = 600;

function path(yEnd: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const x = 420 + ((SCREEN_X - 420) * i) / 30;
		const t = i / 30;
		pts.push(x, 225 + (yEnd - 225) * t * t);
	}
	return pts;
}

function sternGerlach(revealed: boolean) {
	return {
		scene: {
			entities: {
				oven: rect(40, 200, 70, 50, { tone: 'accent', fill: 0.3 }),
				ovenL: text(40, 280, 'oven: silver atoms', { size: 15, anchor: 'start' }),
				beam: segment(110, 225, revealed ? 420 : SCREEN_X, 225, { tone: 'blue', width: 2.5 }),
				poleN: polygon([280, 130, 420, 130, 420, 190, 365, 190, 350, 210, 335, 190, 280, 190], {
					tone: 'error',
					fill: 0.3
				}),
				poleNL: text(310, 160, 'N', { size: 18 }),
				poleS: rect(280, 255, 140, 50, { tone: 'blue', fill: 0.3 }),
				poleSL: text(310, 280, 'S', { size: 18 }),
				magL: text(350, 330, 'uneven magnet', { size: 15 }),
				screen: rect(SCREEN_X, 90, 14, 270, { tone: 'muted', fill: 0.4 }),
				screenL: text(SCREEN_X + 7, 385, 'screen', { size: 15 }),
				...(revealed
					? {
							up: plot(S, path(150), { tone: 'blue', width: 2.5 }),
							down: plot(S, path(300), { tone: 'blue', width: 2.5 }),
							spot1: counter(SCREEN_X + 7, 150, { r: 9, tone: 'blue' }),
							spot2: counter(SCREEN_X + 7, 300, { r: 9, tone: 'blue' }),
							smear: segment(640, 150, 640, 300, { dashed: true, tone: 'muted', width: 3 }),
							r1: text(710, 195, 'expected:', { size: 15, tone: 'muted' }),
							r2: text(710, 218, 'a smear', { size: 15, tone: 'muted' }),
							r3: text(710, 265, 'seen: exactly', { size: 16, tone: 'result' }),
							r4: text(710, 288, 'two spots', { size: 16, tone: 'result' })
						}
					: {
							r1: text(710, 213, 'What lands', { size: 17, tone: 'unknown' }),
							r2: text(710, 238, 'here?', { size: 17, tone: 'unknown' })
						})
			}
		},
		metrics: { s: revealed ? '2' : '?', Z: '47', f: '?', out: '?' }
	};
}

// ── step 3: spin ────────────────────────────────────────────────────────────
function spins(): Entities {
	return {
		sp1: counter(250, 210, { r: 26, tone: 'blue' }),
		sp1A: segment(250, 300, 250, 110, { arrow: 'end', width: 4 }),
		sp1L: text(250, 330, 'spin up', { size: 18 }),
		sp2: counter(550, 210, { r: 26, tone: 'blue' }),
		sp2A: segment(550, 110, 550, 300, { arrow: 'end', width: 4 }),
		sp2L: text(550, 330, 'spin down', { size: 18 }),
		m1: text(400, 375, 'each electron: a tiny magnet', { size: 17 }),
		m2: text(400, 405, 'only two settings, nothing in between', { size: 17, tone: 'result' })
	};
}

// ── step 4: Pauli in a box ──────────────────────────────────────────────────
const arrowUp = (x: number, y: number, tone: Tone = 'blue') =>
	segment(x, y + 12, x, y - 12, { arrow: 'end', tone, width: 2.5 });
const arrowDown = (x: number, y: number, tone: Tone = 'blue') =>
	segment(x, y - 12, x, y + 12, { arrow: 'end', tone, width: 2.5 });

function pauliBox(): Entities {
	const out: Entities = {
		wL: segment(110, 80, 110, 390, { width: 3 }),
		wR: segment(370, 80, 370, 390, { width: 3 }),
		wF: segment(110, 390, 370, 390, { width: 3 }),
		gL: segment(470, 280, 470, 390, { width: 3, tone: 'muted' }),
		gR: segment(730, 280, 730, 390, { width: 3, tone: 'muted' }),
		gF: segment(470, 390, 730, 390, { width: 3, tone: 'muted' }),
		g1: segment(480, 362, 720, 362, { tone: 'muted', width: 2 }),
		gT1: text(600, 230, 'without Pauli: all in level 1', { size: 15, tone: 'muted' }),
		gT2: text(600, 255, 'never happens', { size: 15, tone: 'error' }),
		pT: text(240, 418, 'Pauli: two per level', { size: 16, tone: 'result' })
	};
	// levels at E ∝ n²: y = 390 − 28 n²  →  362, 278, 138
	[1, 2, 3].forEach((n) => {
		const y = 390 - 28 * n * n;
		out[`lv${n}`] = segment(140, y, 340, y, { width: 2 });
		out[`lvT${n}`] = text(170, y - 16, `$n = ${n}$`, { size: 15 });
		out[`pu${n}`] = arrowUp(230, y - 14);
		out[`pd${n}`] = arrowDown(260, y - 14);
	});
	for (let i = 0; i < 6; i++)
		out[`gx${i}`] = (i % 2 ? arrowDown : arrowUp)(515 + i * 34, 348, 'muted');
	return out;
}

// ── the atom ────────────────────────────────────────────────────────────────
const AX = 200;
const AY = 225;
const ringR = (n: number) => 40 * n;

/** Subshells in filling order: name, shell, boxes, ladder row y. */
const SUBS: { name: string; shell: number; boxes: number; y: number }[] = [
	{ name: '1s', shell: 1, boxes: 1, y: 380 },
	{ name: '2s', shell: 2, boxes: 1, y: 325 },
	{ name: '2p', shell: 2, boxes: 3, y: 295 },
	{ name: '3s', shell: 3, boxes: 1, y: 240 },
	{ name: '3p', shell: 3, boxes: 3, y: 210 },
	{ name: '4s', shell: 4, boxes: 1, y: 155 },
	{ name: '3d', shell: 3, boxes: 5, y: 125 }
];

/** For electron i (0-based): its subshell, box, spin up?, shell. */
function place(i: number) {
	let k = i;
	for (const s of SUBS) {
		const b = s.boxes;
		if (k < 2 * b) return { sub: s, box: k % b, up: k < b, shell: s.shell };
		k -= 2 * b;
	}
	throw new Error('too many electrons');
}

/** Electrons in shells 1–4 (all four, zeros included). */
function shells(Z: number): number[] {
	return [1, 2, 3, 4].map((n) => {
		let c = 0;
		for (let i = 0; i < Z; i++) if (place(i).shell === n) c++;
		return c;
	});
}

const filling = (Z: number) => shells(Z).filter((n) => n > 0);

const fillS = (Z: number) => filling(Z).join(', ');
const outer = (Z: number) => {
	const f = filling(Z);
	return String(f[f.length - 1] ?? 0);
};

function atom(Z: number, rings: number, nucText = `+${Z}`): Entities {
	const out: Entities = {
		nuc: counter(AX, AY, { r: 22, tone: 'error' }),
		nucT: text(AX, AY, nucText, { size: 15, w: 40 })
	};
	for (let r = 1; r <= rings; r++)
		out[`ring${r}`] = circle(AX, AY, ringR(r), { dashed: true, tone: 'muted' });
	const f = shells(Z);
	const seen = [0, 0, 0, 0];
	for (let i = 0; i < Z; i++) {
		const sh = place(i).shell;
		const k = seen[sh - 1] ?? 0;
		seen[sh - 1] = k + 1;
		const a = -Math.PI / 2 + (2 * Math.PI * k) / (f[sh - 1] ?? 1);
		out[`e${i}`] = counter(AX + ringR(sh) * Math.cos(a), AY + ringR(sh) * Math.sin(a), {
			r: 7,
			tone: 'blue'
		});
	}
	return out;
}

// ── the energy ladder ───────────────────────────────────────────────────────
const BX = 475;
const BW = 30;
const BH = 24;

function ladder(Z: number, tones: Record<string, Tone> = {}): Entities {
	const out: Entities = {
		eAx: segment(420, 400, 420, 105, { arrow: 'end', width: 2 }),
		eAxL: text(420, 85, 'energy', { size: 15 })
	};
	for (const s of SUBS) {
		out[`l_${s.name}`] = text(BX - 22, s.y, s.name, {
			size: 15,
			...(tones[s.name] ? { tone: tones[s.name] } : {})
		});
		for (let b = 0; b < s.boxes; b++)
			out[`b_${s.name}${b}`] = rect(BX + b * (BW + 6), s.y - BH / 2, BW, BH, {
				fill: 0.04,
				...(tones[s.name] ? { tone: tones[s.name] } : {})
			});
	}
	for (let i = 0; i < Z; i++) {
		const p = place(i);
		const s = p.sub;
		const x0 = BX + p.box * (BW + 6);
		out[`a${i}`] = p.up
			? segment(x0 + 10, s.y + 9, x0 + 10, s.y - 9, { arrow: 'end', tone: 'blue', width: 2 })
			: segment(x0 + 20, s.y - 9, x0 + 20, s.y + 9, { arrow: 'end', tone: 'blue', width: 2 });
	}
	return out;
}

function readout(Z: number | null): Entities {
	return Z === null
		? { sym: text(725, 255, '?', { size: 40, tone: 'unknown' }) }
		: {
				sym: text(725, 255, sym(Z - 1), { size: 40, tone: 'result' }),
				name: text(725, 300, NAMES[Z - 1] ?? '', { size: 16 })
			};
}

// ── step 5 ──────────────────────────────────────────────────────────────────
function room(): Entities {
	return {
		...atom(10, 2),
		work: panel(
			420,
			80,
			355,
			[
				'shell 1: 1s, 1 pattern $\\to$ 2',
				'shell 2: 2s, 2p, $1 + 3 = 4$ $\\to$ 8',
				'shell 3: $1 + 3 + 5 = 9$ $\\to$ 18',
				'shell $n$: $n^2$ patterns',
				'holds $2n^2$ electrons'
			],
			{ title: 'Room in each shell', size: 16, highlight: 4 }
		),
		neonL: text(597, 340, 'neon: $2 + 8 = 10$, both shells full', { size: 16, tone: 'result' })
	};
}

// ── step 6: explore ─────────────────────────────────────────────────────────
function explore(Z: number) {
	return {
		scene: { entities: { ...atom(Z, 3), ...ladder(Z), ...readout(Z) } },
		metrics: { s: '2', Z: String(Z), f: fillS(Z), out: outer(Z) }
	};
}

// ── step 7: potassium ───────────────────────────────────────────────────────
function potassium(revealed: boolean) {
	const Z = revealed ? 19 : 18;
	return {
		scene: {
			entities: {
				...atom(Z, 4, '+19'),
				...ladder(Z, { '4s': 'accent', '3d': 'accent' }),
				...readout(revealed ? 19 : null),
				q: revealed
					? text(400, 418, '4s is lower than 3d. Row 4: 4s, 3d, 4p = 2 + 10 + 6 = 18', {
							size: 16,
							tone: 'result'
						})
					: text(400, 418, 'Potassium has 19 electrons. Where does the 19th go?', {
							size: 16,
							tone: 'unknown'
						})
			}
		},
		metrics: {
			s: '2',
			Z: '19',
			f: revealed ? '2, 8, 8, 1' : '2, 8, 8, ?',
			out: revealed ? '1' : '?'
		}
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'shell 1 takes 2: $11 - 2 = 9$ left',
						'shell 2 takes 8: $9 - 8 = 1$ left',
						'shell 3 gets 1',
						'Filling 2, 8, 1: 1 outer electron'
					],
					{ title: 'Worked: sodium, 11 electrons', size: 16, highlight: 3 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'shell 1 takes 2: $17 - 2 = 15$ left',
								'shell 2 takes 8: $15 - 8 = 7$ left',
								'shell 3 gets 7',
								'Filling 2, 8, 7: 7 outer electrons'
							]
						: ['shell 1 takes 2: ? left', 'shell 2 takes 8: ? left', 'shell 3 gets ?'],
					{
						title: 'Your turn: chlorine, 17 electrons',
						size: 16,
						...(revealed ? { highlight: 3 } : {})
					}
				),
				k1: revealed
					? text(400, 300, 'sodium gives one, chlorine takes one: salt, NaCl', {
							size: 17,
							tone: 'result'
						})
					: text(400, 300, 'up to 18 electrons: fill 2, then 8, then 8', { size: 17 })
			}
		},
		metrics: { s: '2', Z: '17', f: revealed ? '2, 8, 7' : '2, 8, ?', out: revealed ? '7' : '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...periodic(4, { col1: 'accent', col18: 'teal' }, true),
		rules: panel(
			130,
			200,
			540,
			[
				'Spin: each electron is up or down',
				'Pauli: no two electrons in the same state',
				'2 per wave pattern, $2n^2$ per shell',
				'Fill order: 1s 2s 2p 3s 3p 4s 3d 4p',
				'Same outer electrons, same behaviour'
			],
			{ title: 'Rules', size: 16, lineH: 30 }
		)
	};
}

const lesson: LessonInput = {
	id: 'spin-and-the-periodic-table',
	title: 'Spin, Pauli and the periodic table',
	summary:
		'Neon never reacts; sodium, with just one more electron, bursts into flame in water. Spin and one rule about electrons explain why, and build the periodic table.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['energy-levels-and-lasers', 'particle-in-a-box'],
	metrics: [
		{ key: 's', label: 'Spin states' },
		{ key: 'Z', label: 'Electrons' },
		{ key: 'f', label: 'Filling' },
		{ key: 'out', label: 'Outer electrons' }
	],
	goals: [
		{
			text: 'Describe spin: each electron is a tiny magnet that is only ever up or down',
			step: 3
		},
		{ text: 'State Pauli’s rule and use it to fill levels two electrons at a time', step: 4 },
		{ text: 'Show that shell $n$ has $n^2$ wave patterns and holds $2n^2$ electrons', step: 5 },
		{
			text: 'Work out how an atom’s electrons fill its shells, and explain why the rows hold 2, 8, 8 and 18 elements',
			step: 7
		}
	],
	steps: [
		{
			short: 'Neon and sodium',
			chapter: 'problem',
			title: 'Why does one more electron change everything?',
			body: [
				'A neon sign glows red-orange. An orange street lamp glows with sodium. Neon atoms never join with anything. Sodium is so eager to react that it fizzes and burns in water, and it is stored under oil.',
				'Neon has 10 electrons; sodium has 11. <b>Why does one extra electron change an atom so much?</b> The answer also explains the rows of the periodic table.'
			],
			callout: {
				kind: 'concept',
				text: 'The periodic table lists the elements in order of their number of protons, which in a neutral atom is also the number of electrons. Its rows hold 2, 8, 8, then 18 elements, and elements in the same column behave alike.'
			},
			changes: ['+ first three rows of the periodic table', '+ neon and sodium cards'],
			metrics: { s: '?', Z: '11', f: '?', out: '?' },
			scene: { entities: neonSodium() }
		},
		{
			short: 'Two spots',
			chapter: 'predict',
			title: 'A beam of tiny magnets',
			body: [
				'In 1922 Otto Stern and Walther Gerlach fired silver atoms from a hot oven through a magnet with one pointed pole. Each silver atom is a tiny magnet. The uneven field pushes it up or down, by an amount that depends on how it is tilted.',
				'The atoms leave the oven pointing every which way. What pattern do they make on the screen?'
			],
			revealBody: [
				'The atoms land in <b>exactly two spots</b>: one group pushed up, one pushed down, none in between.',
				'An ordinary magnet can point any way at all. These tiny magnets can only be measured pointing one of two ways.'
			],
			changes: [
				'− table and cards',
				'+ oven, magnet and screen',
				'~ (after you answer) the beam splits into two spots'
			],
			metrics: sternGerlach(false).metrics,
			predict: {
				question:
					'Silver atoms, tilted every which way, fly through the magnet. On the screen you see…',
				choices: [
					{
						text: 'a smear from top to bottom, one mark for every tilt',
						hint: 'That is what Stern and Gerlach expected, since ordinary magnets can point any way. It isn’t what they saw.'
					},
					{
						text: 'one spot in the middle: the pushes cancel out',
						hint: 'Each atom is pushed up or down; the pushes don’t cancel. The beam does split.'
					},
					{ text: 'exactly two spots, one above and one below', correct: true },
					{
						text: 'nothing: the magnet stops the atoms',
						hint: 'The magnet only pushes the atoms a little up or down; they all reach the screen.'
					}
				]
			},
			scene: sternGerlach(false).scene,
			live: ({ revealed }) => sternGerlach(revealed === true)
		},
		{
			short: 'Up or down',
			chapter: 'insight',
			title: 'Spin: up or down',
			body: [
				'Every electron is a tiny magnet. This property is called <b>spin</b>. Measured along any direction, an electron’s spin is only ever <b>up or down</b>.',
				'A silver atom has 47 electrons. All but one pair up, so their magnets cancel. The last one decides: spin up, the atom goes up; spin down, it goes down. That makes two spots.'
			],
			callout: {
				kind: 'concept',
				text: 'The name “spin” comes from picturing the electron turning like a top. That picture doesn’t really work: spin is a built-in property of every electron, like its charge.'
			},
			changes: ['− oven, magnet and screen', '+ spin-up and spin-down electrons'],
			metrics: { s: '2', Z: '47', f: '?', out: '?' },
			scene: { entities: spins() }
		},
		{
			short: 'Pauli’s rule',
			chapter: 'derive',
			title: 'No two electrons in the same state',
			body: [
				'In 1925 Wolfgang Pauli found the rule: <b>no two electrons can be in exactly the same state</b>. In the box, a state means one of the allowed waves (level $n$) together with a spin, up or down.',
				'So each level holds just two electrons, one up and one down. Put 6 electrons in the box and they fill levels 1, 2 and 3. The third and fourth must go to level 2, even though level 1 is lower.'
			],
			callout: {
				kind: 'insight',
				text: 'Without Pauli’s rule, every electron would drop into the lowest level, every atom would behave the same, and there would be no chemistry.'
			},
			changes: [
				'− spin pictures',
				'+ box with levels 1–3',
				'+ six electrons, two per level',
				'+ faded box: all in level 1'
			],
			metrics: { s: '2', Z: '6', f: '2, 2, 2', out: '?' },
			scene: { entities: pauliBox() }
		},
		{
			short: 'Room in each shell',
			chapter: 'derive',
			title: 'How many fit in each shell?',
			body: [
				'In an atom the electron’s waves are 3D. Shell $n$ has $n^2$ wave patterns with about the same energy. Shell 1 has one round pattern, 1s. Shell 2 has a round one, 2s, and three dumbbell-shaped ones, 2p, pointing three different ways.',
				'Each pattern takes 2 electrons, one up and one down. So shell $n$ holds <b>$2n^2$ electrons</b>: 2, 8, 18, 32. Neon’s 10 electrons fill shells 1 and 2 exactly.'
			],
			callout: {
				kind: 'tip',
				text: 'Shell 3 has one round pattern (3s), three dumbbells (3p) and five more patterns (3d): $1 + 3 + 5 = 9 = 3^2$. The rings in the picture are only for counting; really each shell is a cloud of waves.'
			},
			changes: ['− boxes', '+ neon atom with shells 1 and 2', '+ working: room in each shell'],
			metrics: { s: '2', Z: '10', f: '2, 8', out: '8' },
			scene: { entities: room() }
		},
		{
			short: 'Build the atoms',
			chapter: 'explore',
			title: 'Add electrons one at a time',
			body: [
				'Each new electron goes into the lowest empty place on the ladder: two per box, one up and one down.',
				'Neon (10) fills shell 2 exactly, with nothing to share, so it never reacts. Sodium (11) has a <b>single electron alone in shell 3</b>, easy to give away. Lithium (3) is the same, which is why it sits in sodium’s column. Argon (18) fills 3s and 3p, and is unreactive like neon.'
			],
			callout: {
				kind: 'tip',
				text: 'Boxes at the same height each get one electron before any of them takes a second: electrons push each other apart.'
			},
			changes: ['− working', '+ energy ladder', '+ electron slider', '+ element readout'],
			metrics: explore(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'Z', label: 'Electrons', min: 1, max: 18, step: 1, value: 11 }]
			},
			scene: explore(11).scene,
			live: (v) => explore(Math.round(Number(v.Z)))
		},
		{
			short: 'Potassium',
			chapter: 'predict',
			title: 'Where does the 19th electron go?',
			body: [
				'Argon’s 18 electrons fill 1s, 2s, 2p, 3s and 3p. Shell 3 still has 10 empty places, in its five 3d patterns. Potassium has 19 electrons. Where does the 19th one go?'
			],
			revealBody: [
				'It goes into <b>4s</b>, the start of shell 4. In a big atom, an s wave reaches in close to the nucleus, inside the other electrons, and feels a stronger pull. That pulls 4s below 3d. So potassium starts row 4, under sodium, with 1 outer electron.',
				'After 4s comes 3d (10 electrons, scandium to zinc), then 4p (6). So row 4 holds $2 + 10 + 6 = 18$ elements.'
			],
			callout: {
				kind: 'warn',
				text: 'A shell’s room (2, 8, 18) isn’t the length of a row (2, 8, 8, 18). The rows follow the order the boxes fill by energy, and 3d fills after 4s.'
			},
			changes: ['− slider', '+ empty ring for shell 4', '~ (after you answer) electron 19 in 4s'],
			metrics: potassium(false).metrics,
			predict: {
				question: 'Potassium’s 19th electron goes…',
				choices: [
					{
						text: 'into shell 3, which still has 10 empty places',
						hint: 'Shell 3 does have room, in its 3d patterns. But in a big atom, 3d is higher in energy than 4s.'
					},
					{ text: 'into shell 4, in its 4s pattern', correct: true },
					{
						text: 'into shell 1, the lowest level',
						hint: 'Shell 1 already has two electrons, one up and one down. Pauli’s rule allows no third.'
					},
					{
						text: 'nowhere: argon is full, so potassium can’t exist',
						hint: 'Potassium exists. A full set of boxes only means the next electron must go higher.'
					}
				]
			},
			scene: potassium(false).scene,
			live: ({ revealed }) => potassium(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Chlorine’s outer electrons',
			body: ['Chlorine has 17 electrons. How many are in its outer shell?'],
			revealBody: [
				'$17 - 2 - 8 = 7$. Chlorine is 2, 8, 7: <b>7 outer electrons</b>, one short of a full 8.',
				'So chlorine grabs an electron, and sodium gives one away. Together they make table salt, sodium chloride.'
			],
			changes: [
				'− atom and ladder',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Chlorine has … outer electrons.',
				answer: 7,
				tolerance: 0,
				hints: [
					{
						values: [17],
						text: 'That’s all of chlorine’s electrons. Fill shells 1 and 2 first: how many are left for shell 3?'
					},
					{ values: [15], text: 'That is what is left after shell 1. Shell 2 takes 8 more.' },
					{ values: [9], text: 'Shell 1 takes 2 as well: $17 - 2 - 8$.' }
				],
				otherHint: 'Take away 2 for shell 1 and 8 for shell 2: $17 - 2 - 8$.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each electron has <b>spin</b>: measured, it is up or down, nothing in between.</li><li>Pauli: <b>no two electrons in the same state</b>, so each wave pattern holds 2.</li><li>Shell $n$ has $n^2$ patterns and holds $2n^2$ electrons: 2, 8, 18.</li><li>Electrons fill by energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. So the rows hold 2, 8, 8, 18.</li><li>Atoms with the same number of outer electrons behave alike.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the nucleus at the centre of every atom, and how Rutherford found it.'
			},
			changes: ['− panels', '+ periodic table, four rows', '+ rules'],
			metrics: { s: '2', Z: '11', f: '2, 8, 1', out: '1' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many electrons can the $n = 4$ shell hold?',
			answer: 32,
			unit: 'electrons',
			explain: 'Shell $n$ holds $2n^2 = 2 \\times 4^2 = 32$ electrons.'
		},
		{
			kind: 'choice',
			question: 'Sodium is 2, 8, 1. Which element behaves most like it?',
			choices: [
				{ text: 'neon (2, 8)' },
				{ text: 'magnesium (2, 8, 2)' },
				{ text: 'potassium (2, 8, 8, 1)', correct: true },
				{ text: 'chlorine (2, 8, 7)' }
			],
			explain:
				'Atoms with the same number of outer electrons behave alike; both sodium and potassium have one.'
		},
		{
			kind: 'choice',
			question: 'By the Pauli principle, one wave pattern (orbital) can hold…',
			choices: [
				{ text: 'any number of electrons' },
				{ text: 'at most 2 electrons, with opposite spins', correct: true },
				{ text: 'at most 2 electrons, with the same spin' },
				{ text: 'only 1 electron' }
			],
			explain:
				'No two electrons can be in the same state, and spin gives just two states: up and down.'
		}
	]
};

export default lesson;
