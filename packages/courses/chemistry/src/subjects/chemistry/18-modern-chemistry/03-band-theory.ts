import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/03-band-theory.md
 * No band entity in the kits: bands are math-2d rects, levels are segments.
 * N atoms → N levels at E_j = centre + H cos(jπ/(N+1)) (a chain of atoms).
 * 1 g Na = 6.02e23 / 23.0 = 2.62e22 atoms. kT at 25 °C = 8.617e-5 × 298 = 0.0257 eV.
 * Jump chance e^(−Eg/2kT): Ge 0.67 eV 2.2e-6; Si 1.12 eV 3.4e-10; GaAs 1.42 eV 9.8e-13;
 * diamond 5.5 eV 3e-47. Si 25 → 100 °C: ×80. Copper: resistance +29 % over 75 K
 * (0.0039 /K), so it conducts about a quarter less (1/1.29 = 0.77).
 */

type Entities = Record<string, Entity>;

// ── step 1: three rods and a meter ──────────────────────────────────────────
function rod(
	id: string,
	x: number,
	tone: Tone,
	name: string,
	reading: string,
	rTone: Tone
): Entities {
	return {
		[`${id}M`]: circle(x, 110, 30, { tone: 'ink' }),
		[`${id}A`]: text(x, 110, 'A', { size: 20 }),
		[`${id}W`]: segment(x, 140, x, 190, { width: 2, tone: 'muted' }),
		[`${id}R`]: rect(x - 70, 190, 140, 40, { tone, fill: 0.6 }),
		[`${id}N`]: text(x, 260, name, { size: 17 }),
		[`${id}V`]: text(x, 300, reading, { size: 16, tone: rTone })
	};
}

function puzzle(): Entities {
	return {
		...rod('cu', 150, 'accent', 'copper', 'big current', 'result'),
		...rod('gl', 400, 'teal', 'glass', 'no current', 'error'),
		...rod('si', 650, 'muted', 'pure silicon', 'tiny current', 'blue'),
		siW: text(650, 330, 'bigger when warm', { size: 15, tone: 'blue' }),
		why: text(400, 395, 'Why so different?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: N atoms → N levels → a band ─────────────────────────────────────
const LX0 = 470;
const LX1 = 700;
const LC = 200;
const LH = 110;
const STEPS_N = [1, 2, 4, 8, 16];

function levels(raw: number) {
	const k = Math.min(6, Math.max(1, Math.round(raw)));
	const many = k === 6;
	const N = many ? 16 : STEPS_N[k - 1]!;
	const e: Entities = {
		eAx: segment(440, 330, 440, 70, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(440, 50, 'energy', { size: 15, tone: 'muted' }),
		band: rect(LX0, LC - LH, LX1 - LX0, 2 * LH, { tone: 'blue', fill: 0.3, alpha: many ? 1 : 0 })
	};
	for (let j = 1; j <= 16; j++) {
		const on = !many && j <= N;
		const y = on ? LC - LH * Math.cos((j * Math.PI) / (N + 1)) : LC;
		e[`lv${j}`] = segment(LX0, y, LX1, y, { width: 2.5, tone: 'blue', alpha: on ? 1 : 0 });
	}
	for (let j = 0; j < 16; j++) {
		const on = j < N;
		e[`at${j}`] = counter(80 + 24 * j, 400, { r: 9, tone: 'given', text: '', alpha: on ? 1 : 0 });
	}
	e.atL = text(
		260,
		360,
		many ? 'about $10^{22}$ atoms in 1 g of sodium' : `${N} sodium ${N === 1 ? 'atom' : 'atoms'}`,
		{
			size: 16
		}
	);
	if (many) e.dots = text(480, 400, '…', { size: 22 });
	e.lvL = text(
		585,
		360,
		many ? 'a band: too close to count' : `${N} ${N === 1 ? 'level' : 'levels'}`,
		{
			size: 16,
			tone: 'blue'
		}
	);
	return {
		scene: { entities: e },
		metrics: {
			N: many ? '$2.6 \\times 10^{22}$' : String(N),
			gap: '—',
			band: many ? 'a band' : `${N} levels`,
			cond: '?'
		}
	};
}

// ── step 3: sodium's half-full band ────────────────────────────────────────
function sodium(): Entities {
	return {
		eAx: segment(100, 380, 100, 60, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(100, 40, 'energy', { size: 15, tone: 'muted' }),
		band: rect(140, 90, 230, 220, { tone: 'blue', fill: 0.12 }),
		full: rect(140, 200, 230, 110, { tone: 'blue', fill: 0.65 }),
		bandL: text(255, 340, 'sodium’s 3s band', { size: 17 }),
		emptyL: text(255, 145, 'empty levels', { size: 16, tone: 'muted' }),
		fullL: text(255, 255, 'filled levels', { size: 16, tone: 'ink' }),
		push: segment(400, 215, 400, 175, { width: 3, arrow: 'end', tone: 'result' }),
		t1: text(610, 150, 'an empty level is right above', { size: 17 }),
		t2: text(610, 190, 'a tiny push lifts electrons into it', { size: 17 }),
		t3: text(610, 240, 'they move: a current flows', { size: 18, tone: 'result' })
	};
}

// ── step 4: diamond ─────────────────────────────────────────────────────────
function diamond(revealed: boolean) {
	const e: Entities = {
		eAx: segment(100, 400, 100, 50, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(100, 30, 'energy', { size: 15, tone: 'muted' }),
		cb: rect(140, 70, 230, 70, { tone: 'blue', fill: 0.12 }),
		vb: rect(140, 320, 230, 70, { tone: 'blue', fill: 0.65 }),
		cbL: text(255, 105, 'empty band', { size: 16, tone: 'muted' }),
		vbL: text(255, 355, 'full band', { size: 16, tone: 'ink' }),
		gapA: segment(400, 318, 400, 142, { width: 2, arrow: 'both', tone: 'error' }),
		gapL: text(420, 230, 'gap 5.5 eV', { size: 17, tone: 'error', anchor: 'start' }),
		t1: text(650, 120, 'diamond', { size: 22 })
	};
	if (revealed) {
		e.t2 = text(650, 190, 'no current', { size: 18, tone: 'error' });
		e.t3 = text(650, 230, 'nowhere for electrons', { size: 16 });
		e.t4 = text(650, 260, 'to move into', { size: 16 });
		e.t5 = text(650, 310, 'an insulator', { size: 18, tone: 'error' });
	} else {
		e.t2 = text(650, 190, 'a push from a battery:', { size: 16 });
		e.t3 = text(650, 230, 'current?', { size: 20, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: {
			N: '—',
			gap: '5.5 eV',
			band: 'full',
			cond: revealed ? 'no' : '?'
		}
	};
}

// ── step 5: why a full band carries no current ─────────────────────────────
function arrows(id: string, x: number, y: number, right: boolean, left: boolean): Entities {
	const e: Entities = {};
	e[`${id}r`] = segment(x + 8, y, x + 48, y, {
		width: 3,
		arrow: 'end',
		tone: 'result',
		alpha: right ? 1 : 0
	});
	e[`${id}l`] = segment(x - 8, y, x - 48, y, {
		width: 3,
		arrow: 'end',
		tone: 'accent',
		alpha: left ? 1 : 0
	});
	return e;
}

function fullBand(): Entities {
	const e: Entities = {
		boxA: rect(60, 90, 300, 230, { tone: 'blue', fill: 0.08 }),
		boxB: rect(440, 90, 300, 230, { tone: 'blue', fill: 0.08 }),
		hA: text(210, 60, 'full band, with a push', { size: 17 }),
		hB: text(590, 60, 'half-full band, with a push', { size: 17 })
	};
	for (let i = 0; i < 5; i++) {
		const y = 290 - 45 * i;
		e[`la${i}`] = segment(70, y + 12, 350, y + 12, { width: 1, tone: 'muted' });
		e[`lb${i}`] = segment(450, y + 12, 730, y + 12, { width: 1, tone: 'muted' });
		Object.assign(e, arrows(`a${i}`, 210, y, true, true));
		// Half-full after a push: two pairs at the bottom, then right-movers only.
		Object.assign(e, arrows(`b${i}`, 590, y, i < 4, i < 2));
	}
	e.sumA = text(210, 355, '5 right, 5 left: no flow', { size: 17, tone: 'error' });
	e.sumB = text(590, 355, '4 right, 2 left: a current', { size: 17, tone: 'result' });
	return e;
}

// ── step 6: band gaps ───────────────────────────────────────────────────────
interface Mat {
	name: string;
	gap: number;
	chance: string;
	kind: string;
	tone: Tone;
}
const MATS: Mat[] = [
	{ name: 'copper', gap: 0, chance: 'no jump needed', kind: 'metal: conducts', tone: 'result' },
	{
		name: 'germanium',
		gap: 0.67,
		chance: '$2 \\times 10^{-6}$',
		kind: 'semiconductor',
		tone: 'blue'
	},
	{
		name: 'silicon',
		gap: 1.12,
		chance: '$3 \\times 10^{-10}$',
		kind: 'semiconductor',
		tone: 'blue'
	},
	{
		name: 'gallium arsenide',
		gap: 1.42,
		chance: '$1 \\times 10^{-12}$',
		kind: 'semiconductor',
		tone: 'blue'
	},
	{ name: 'diamond', gap: 5.5, chance: '$3 \\times 10^{-47}$', kind: 'insulator', tone: 'error' }
];

function gaps(raw: number) {
	const i = Math.min(4, Math.max(0, Math.round(raw)));
	const m = MATS[i]!;
	const metal = m.gap === 0;
	const vTop = 330;
	const cBot = metal ? 350 : vTop - 40 * m.gap;
	const e: Entities = {
		eAx: segment(90, 410, 90, 40, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(90, 25, 'energy', { size: 15, tone: 'muted' }),
		vb: rect(120, vTop, 240, 70, { tone: 'blue', fill: 0.65 }),
		cb: rect(120, cBot - 70, 240, 70, { tone: 'blue', fill: metal ? 0.3 : 0.12 }),
		gapA: segment(385, vTop - 2, 385, metal ? vTop - 4 : cBot + 2, {
			width: 2,
			arrow: 'both',
			tone: 'error',
			alpha: metal ? 0 : 1
		}),
		m1: text(600, 80, m.name, { size: 22 }),
		m2: text(600, 130, metal ? 'bands overlap: no gap' : `gap: ${m.gap} eV`, { size: 17 }),
		m3: text(600, 185, 'jump chance at 25 °C:', { size: 16, tone: 'muted' }),
		m4: text(600, 220, m.chance, { size: 18 }),
		m5: text(600, 280, m.kind, { size: 19, tone: m.tone })
	};
	return {
		scene: { entities: e },
		metrics: {
			N: '—',
			gap: metal ? '0 (overlap)' : `${m.gap} eV`,
			band: metal ? 'partly full' : 'full + empty',
			cond: metal ? 'yes' : i === 4 ? 'no' : 'a little'
		}
	};
}

// ── step 7: warming up ──────────────────────────────────────────────────────
function warm(raw: string) {
	const hot = raw === '100';
	const e: Entities = {
		siH: text(200, 60, 'silicon', { size: 20 }),
		vb: rect(80, 300, 240, 70, { tone: 'blue', fill: 0.65 }),
		cb: rect(80, 85, 240, 70, { tone: 'blue', fill: 0.12 }),
		gapL: text(200, 228, 'gap 1.12 eV', { size: 15, tone: 'error' }),
		siR: text(200, 405, hot ? '80 times as many jump' : 'a few jump', { size: 17, tone: 'blue' }),
		cuH: text(590, 60, 'copper', { size: 20 }),
		cuR: rect(470, 180, 240, 40, { tone: 'accent', fill: 0.6 }),
		cu1: text(590, 270, hot ? 'atoms shake harder' : 'atoms shake a little', { size: 16 }),
		cu2: text(590, 310, hot ? 'conducts about a quarter less' : 'conducts very well', {
			size: 17,
			tone: hot ? 'error' : 'result'
		})
	};
	// Electrons lifted into silicon's conduction band (drawn, not to scale).
	for (let j = 0; j < 8; j++) {
		const on = hot || j < 1;
		e[`el${j}`] = counter(105 + 27 * j, 120, { r: 7, tone: 'blue', text: '', alpha: on ? 1 : 0 });
	}
	return {
		scene: { entities: e },
		metrics: {
			N: '—',
			gap: '1.12 eV (silicon)',
			band: hot ? '100 °C' : '25 °C',
			cond: hot ? 'silicon ×80, copper less' : 'silicon a little, copper well'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		mB: rect(40, 120, 90, 70, { tone: 'blue', fill: 0.3 }),
		mF: rect(40, 160, 90, 30, { tone: 'blue', fill: 0.65 }),
		mL: text(85, 220, 'metal', { size: 16, tone: 'result' }),
		sC: rect(160, 100, 90, 40, { tone: 'blue', fill: 0.12 }),
		sV: rect(160, 170, 90, 40, { tone: 'blue', fill: 0.65 }),
		sL: text(205, 240, 'semiconductor', { size: 16, tone: 'blue' }),
		iC: rect(280, 60, 90, 40, { tone: 'blue', fill: 0.12 }),
		iV: rect(280, 170, 90, 40, { tone: 'blue', fill: 0.65 }),
		iL: text(325, 240, 'insulator', { size: 16, tone: 'error' }),
		rules: panel(
			400,
			40,
			380,
			[
				'$N$ atoms → $N$ levels → a band',
				'Partly full band: a metal',
				'Full band can’t carry current',
				'Small gap: a semiconductor',
				'Big gap: an insulator',
				'Warmth: semiconductors conduct more'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'band-theory',
	title: 'Bands: metals, insulators and semiconductors',
	summary:
		'Copper carries a current, glass carries none, and silicon carries a little that grows as it warms. Join billions of atoms’ orbitals into bands and all three make sense.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['molecular-orbitals', 'metallic-bonding'],
	metrics: [
		{ key: 'N', label: 'Atoms' },
		{ key: 'gap', label: 'Band gap' },
		{ key: 'band', label: 'Bands' },
		{ key: 'cond', label: 'Conducts?' }
	],
	goals: [
		{
			text: 'Explain how the orbitals of $N$ atoms make $N$ levels that crowd into a band',
			step: 2
		},
		{ text: 'Explain why a partly full band conducts and a full band can’t', step: 5 },
		{ text: 'Sort solids into metals, semiconductors and insulators by their band gap', step: 6 },
		{ text: 'Explain why warming helps a semiconductor conduct but hinders a metal', step: 7 }
	],
	steps: [
		{
			short: 'Three rods',
			chapter: 'problem',
			title: 'Why does copper conduct, glass not, and silicon a little?',
			body: [
				'Connect a battery and a meter through a copper rod and a big current flows. Through a glass rod, none. Through a rod of pure silicon, the stuff of computer chips, a tiny current flows, and it grows when the silicon is warmed.',
				'All three are solids packed with atoms and electrons. <b>Why do electrons flow freely in one, not at all in another, and a little in the third?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A current is electrons drifting one way through a solid. The meter (A, an ammeter) measures how much flows.'
			},
			changes: ['+ copper, glass and silicon rods', '+ a meter on each'],
			metrics: { N: '?', gap: '?', band: '?', cond: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Levels become bands',
			chapter: 'explore',
			title: 'Many atoms, many levels',
			body: [
				'Two atoms’ orbitals make two molecular orbitals. Four atoms make four, eight make eight: <b>$N$ atoms make $N$ levels</b>, all spread over about the same range of energy.',
				'A grain of sodium has billions of billions of atoms, so its levels are packed so close they form a smooth <b>band</b>. Drag the slider to add atoms.'
			],
			callout: {
				kind: 'insight',
				text: 'This is the sea of electrons from metallic bonding, seen as orbitals: each band belongs to the whole lump of metal.'
			},
			changes: [
				'− rods and meters',
				'+ a row of sodium atoms',
				'+ their energy levels',
				'+ slider: atoms'
			],
			metrics: levels(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'Atoms (1, 2, 4, 8, 16, a lump)', min: 1, max: 6, step: 1, value: 1 }
				]
			},
			scene: levels(1).scene,
			live: (v) => levels(Number(v.k))
		},
		{
			short: 'Half-full band',
			chapter: 'insight',
			title: 'Sodium’s band is only half full',
			body: [
				'Each level holds two electrons, so a band of $N$ levels holds $2N$. Each sodium atom gives one outer electron, so its 3s band is <b>half full</b>.',
				'Right above the top electrons lie empty levels. The tiny push from a battery lifts electrons into them, so they can move through the metal. That is why sodium, and every metal, conducts.'
			],
			callout: {
				kind: 'tip',
				text: 'The top of the filled part is where the action is. Electrons deep in the band can’t move: the levels right above them are already taken.'
			},
			changes: ['− atoms and slider', '~ the band, half filled', '+ a push into the empty levels'],
			metrics: { N: '$2.6 \\times 10^{22}$', gap: '—', band: 'half full', cond: 'yes' },
			scene: { entities: sodium() }
		},
		{
			short: 'Diamond’s bands',
			chapter: 'predict',
			title: 'Diamond: a full band, and a big gap',
			body: [
				'In diamond, every outer electron is in a C–C bond. The bonding orbitals make a band that is <b>completely full</b>. The next band, made from antibonding orbitals, is empty and lies 5.5 eV higher.',
				'Connect a battery across a diamond. Will a current flow?'
			],
			revealBody: [
				'<b>No.</b> A full band has no empty level for its electrons to move into, and the next band is far too high for a battery’s push to reach.',
				'The energy range with no levels is called the <b>band gap</b>. A wide gap makes an insulator.'
			],
			callout: {
				kind: 'warn',
				text: 'Conducting is not about how many electrons a solid has. Diamond is packed with electrons; what it lacks is empty levels right above them.'
			},
			changes: ['− sodium’s band', '+ a full band and an empty band', '+ the gap between them'],
			metrics: diamond(false).metrics,
			predict: {
				question: 'A battery across a diamond…',
				choices: [
					{
						text: 'makes a big current: diamond is full of electrons',
						hint: 'Having electrons is not enough. To move, an electron needs an empty level to move into.'
					},
					{ text: 'makes no current: the band is full and the gap too big', correct: true },
					{
						text: 'makes a current, because the carbon atoms touch',
						hint: 'They touch, but every level in the band is taken, and the empty band is 5.5 eV up.'
					}
				]
			},
			scene: diamond(false).scene,
			live: ({ revealed }) => diamond(revealed === true)
		},
		{
			short: 'Full means stuck',
			chapter: 'prove',
			title: 'Why a full band can’t carry a current',
			body: [
				'In each level of a band, one electron can move right and one can move left. In a <b>full</b> band every place is taken, so for every electron moving right there is one moving left. A push can’t change that: there is nowhere new to go. No net flow.',
				'In a <b>half-full</b> band, the push moves electrons up into empty right-moving places. Now more move right than left, and a current flows.'
			],
			callout: {
				kind: 'concept',
				text: 'So the rule is: <b>partly full band → conductor; full band with a gap above → no current</b>, until something lifts electrons across the gap.'
			},
			changes: [
				'− diamond’s bands',
				'+ a full band with right and left movers',
				'+ a half-full band after a push'
			],
			metrics: { N: '—', gap: '—', band: 'full vs half full', cond: 'no vs yes' },
			scene: { entities: fullBand() }
		},
		{
			short: 'Size of the gap',
			chapter: 'explore',
			title: 'Small gap, big gap',
			body: [
				'Heat can lift a few electrons across the gap. The chance for each electron is about $e^{-E_g/2kT}$, where $E_g$ is the gap and $kT = 0.0257$ eV at 25 °C. Every extra 0.1 eV of gap makes the chance about 7 times smaller.',
				'A small gap (up to about 3 eV) gives a <b>semiconductor</b>: a few electrons jump, so it conducts a little. A big gap gives an <b>insulator</b>. Slide through the materials.'
			],
			callout: {
				kind: 'tip',
				text: 'Silicon has about $5 \\times 10^{22}$ atoms in every cm³, so even a chance of $3 \\times 10^{-10}$ lifts a great many electrons. Diamond’s chance is effectively zero.'
			},
			changes: ['− the right- and left-movers', '+ two bands with a gap', '+ slider: material'],
			metrics: gaps(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Material', min: 0, max: 4, step: 1, value: 2 }]
			},
			scene: gaps(2).scene,
			live: (v) => gaps(Number(v.m))
		},
		{
			short: 'Warm it up',
			chapter: 'insight',
			title: 'Heat helps silicon and hinders copper',
			body: [
				'Warm silicon from 25 °C to 100 °C and the jump chance grows about <b>80 times</b>, so it conducts far better. Warm copper the same way and it conducts about a quarter less: its atoms shake harder and get in the electrons’ way.',
				'Switch between the two temperatures. This opposite behaviour is how you tell a semiconductor from a metal.'
			],
			callout: {
				kind: 'warn',
				text: 'A semiconductor is not a “bad metal”. A metal’s electrons are already free to move; a semiconductor’s must first be lifted across the gap, which warmth or light can do.'
			},
			changes: [
				'− material slider',
				'+ silicon’s bands and a copper rod',
				'+ toggle: 25 °C / 100 °C'
			],
			metrics: warm('25').metrics,
			interact: {
				kind: 'toggle',
				key: 'T',
				label: 'Temperature',
				value: '25',
				options: [
					{ value: '25', label: '25 °C' },
					{ value: '100', label: '100 °C' }
				]
			},
			scene: warm('25').scene,
			live: (v) => warm(String(v.T))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The orbitals of $N$ atoms make $N$ levels; in a solid they crowd into <b>bands</b>.</li><li>A <b>partly full</b> band conducts: empty levels sit right above the electrons. That is a metal.</li><li>A <b>full</b> band can’t carry a current: every right-mover is matched by a left-mover.</li><li>The <b>band gap</b> decides the rest: a small gap (silicon, 1.12 eV) makes a semiconductor, a big gap (diamond, 5.5 eV) an insulator.</li><li>Warmth helps a semiconductor conduct and makes a metal conduct a little less.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: light can lift electrons across gaps too. The gaps that light can jump decide what colour things are.'
			},
			changes: ['− silicon and copper', '+ the three kinds of band picture', '+ rules'],
			metrics: { N: '$N$ → $N$ levels', gap: 'metal 0, Si 1.12, C 5.5 eV', band: '—', cond: '—' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A material conducts noticeably better when it is warmed. It is most likely…',
			choices: [
				{ text: 'a metal' },
				{ text: 'a semiconductor', correct: true },
				{ text: 'an insulator with a very big gap' },
				{ text: 'a superconductor' }
			],
			explain:
				'Heat lifts more electrons across a small band gap. A metal does the opposite: its shaking atoms get in the electrons’ way.'
		},
		{
			kind: 'choice',
			question: 'Which of these has the largest band gap?',
			choices: [
				{ text: 'germanium' },
				{ text: 'silicon' },
				{ text: 'gallium arsenide' },
				{ text: 'diamond', correct: true }
			],
			explain:
				'Diamond’s gap is 5.5 eV, far above silicon (1.12), gallium arsenide (1.42) and germanium (0.67), which is why it is an insulator.'
		},
		{
			kind: 'number',
			question:
				'A band in a crystal is made from 1000 levels. How many electrons can it hold when full?',
			answer: 2000,
			unit: 'electrons',
			explain: 'Each level holds two electrons: $2 \\times 1000 = 2000$.'
		}
	]
};

export default lesson;
