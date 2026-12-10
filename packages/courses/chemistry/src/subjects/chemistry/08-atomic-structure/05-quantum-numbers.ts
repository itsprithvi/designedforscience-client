import type { Entity } from '@dfs/engine';
import { orbitalBoxes } from '@dfs/kit-chem-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/05-quantum-numbers.md
 * l = 0 … n − 1; m_l = −l … +l (2l + 1 orbitals); m_s = ±½.
 * Shell n: n² orbitals, 2n² electrons. n = 3, l = 1 → 3p: 6 electrons.
 * Neon 1s² 2s² 2p⁶: ten different sets of four numbers.
 * The forbidden "same spin" pair is drawn with a rect and two segment arrows,
 * since orbitalBoxes always pairs opposite spins.
 */

type Entities = Record<string, Entity>;

const LETTER = ['s', 'p', 'd', 'f'];

// ── step 1: neon and a hostel address ────────────────────────────────────────
function neonBoxes(x: number, y: number, size: number) {
	return orbitalBoxes(x, y, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, 6], { size });
}

function puzzle(): Entities {
	return {
		neonT: text(400, 70, 'neon: 10 electrons in 5 orbitals', { size: 18 }),
		neon: neonBoxes(268, 150, 44),
		addr: table(
			120,
			250,
			[
				['hostel', 'floor', 'wing', 'room', 'bed'],
				['electron', '?', '?', '?', '?']
			],
			{ colW: [120, 110, 110, 110, 110], rowH: 44 }
		),
		q: text(400, 395, 'Each orbital holds 2. How do we name each electron?', {
			size: 18,
			tone: 'unknown'
		})
	};
}

// ── step 2: the shell ────────────────────────────────────────────────────────
function shell(nRaw: number) {
	const n = Math.min(4, Math.max(1, Math.round(nRaw)));
	const names: string[] = [];
	const boxes: number[] = [];
	for (let l = 0; l < n; l++) {
		names.push(`${n}${LETTER[l]}`);
		boxes.push(2 * l + 1);
	}
	const size = 30;
	const w = n * n * size + (n - 1) * 22;
	const ls = Array.from({ length: n }, (_, l) => l).join(', ');
	return {
		scene: {
			entities: {
				head: text(400, 70, `$n = ${n}$`, { size: 26 }),
				subs: text(400, 120, `subshells: ${names.join(', ')}`, { size: 17 }),
				boxes: orbitalBoxes(
					400 - w / 2,
					200,
					names,
					boxes,
					boxes.map(() => 0),
					{ size }
				),
				orbs: text(400, 300, `orbitals: ${n * n} = $${n}^2$`, { size: 18 }),
				els: text(400, 340, `electrons: up to ${2 * n * n}`, { size: 18, tone: 'result' })
			}
		},
		metrics: { n: String(n), l: ls, ml: '?', ms: '?' }
	};
}

// ── step 3: the rules ────────────────────────────────────────────────────────
function rulesPanel(x: number, y: number, w: number) {
	return panel(
		x,
		y,
		w,
		[
			'$n = 1, 2, 3, \\ldots$  shell: size and energy',
			'$l = 0$ to $n - 1$  subshell: shape',
			'$m_l = -l$ to $+l$  orbital: direction'
		],
		{ title: 'The rules', size: 16, lineH: 36 }
	);
}

function rulesScene(): Entities {
	return {
		lt: table(
			155,
			40,
			[
				['$l$', 'name', '$m_l$ can be', 'orbitals'],
				['0', 's', '0', '1'],
				['1', 'p', '−1, 0, +1', '3'],
				['2', 'd', '−2, −1, 0, +1, +2', '5'],
				['3', 'f', '−3 to +3', '7']
			],
			{ colW: [60, 80, 250, 100], rowH: 40 }
		),
		rules: rulesPanel(120, 265, 560)
	};
}

// ── step 4: which is wrong? ──────────────────────────────────────────────────
function check(revealed: boolean) {
	const e: Entities = {
		sets: table(
			40,
			60,
			[
				['', '$n$', '$l$', '$m_l$'],
				['A', '1', '0', '0'],
				['B', '2', '1', '−1'],
				['C', '2', '2', '0'],
				['D', '3', '2', '−2']
			],
			{ colW: [80, 80, 80, 100], rowH: 44, highlightRow: revealed ? 3 : undefined, tone: 'error' }
		),
		rules: rulesPanel(405, 60, 375)
	};
	if (revealed) {
		e.why = text(210, 330, 'C: for $n = 2$, $l$ can only be 0 or 1', { size: 16, tone: 'error' });
		e.why2 = text(210, 365, 'there is no 2d subshell', { size: 16 });
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { n: '2', l: '2 ✗', ml: '0', ms: '—' }
			: { n: '?', l: '?', ml: '?', ms: '?' }
	};
}

// ── step 5: spin ─────────────────────────────────────────────────────────────
function spin(mode: string) {
	const same = mode === 'same';
	return {
		scene: {
			entities: {
				box: rect(100, 120, 160, 160, { tone: 'ink', fill: 0.04 }),
				boxL: text(180, 310, '1s orbital', { size: 16 }),
				e1: segment(150, 255, 150, 145, { width: 3.5, arrow: 'end', tone: 'blue' }),
				e2: segment(210, same ? 255 : 145, 210, same ? 145 : 255, {
					width: 3.5,
					arrow: 'end',
					tone: same ? 'error' : 'blue'
				}),
				t1: text(560, 120, 'electron 1: $n = 1, l = 0, m_l = 0, m_s = +\\tfrac{1}{2}$', {
					size: 16
				}),
				t2: text(
					560,
					170,
					`electron 2: $n = 1, l = 0, m_l = 0, m_s = ${same ? '+' : '-'}\\tfrac{1}{2}$`,
					{ size: 16, tone: same ? 'error' : 'ink' }
				),
				verdict: text(
					560,
					240,
					same ? 'not allowed: same four numbers' : 'allowed: opposite spins',
					{ size: 19, tone: same ? 'error' : 'result' }
				),
				pauli: text(
					400,
					390,
					'Pauli: no two electrons in an atom have the same four quantum numbers',
					{ size: 16, w: 720 }
				)
			}
		},
		metrics: {
			n: '1',
			l: '0',
			ml: '0',
			ms: same ? '+½ and +½ (not allowed)' : '+½ and −½'
		}
	};
}

// ── step 6: neon's addresses ─────────────────────────────────────────────────
function neonTable(): Entities {
	const rows: string[][] = [['orbital', '$n$', '$l$', '$m_l$', '$m_s$']];
	const add = (orb: string, n: number, l: number, ml: string) => {
		rows.push([orb, String(n), String(l), ml, '+½']);
		rows.push([orb, String(n), String(l), ml, '−½']);
	};
	add('1s', 1, 0, '0');
	add('2s', 2, 0, '0');
	add('2p', 2, 1, '−1');
	add('2p', 2, 1, '0');
	add('2p', 2, 1, '+1');
	return {
		addr: table(40, 40, rows, { colW: [90, 60, 60, 70, 70], rowH: 32, size: 15 }),
		neon: neonBoxes(470, 120, 40),
		n1: text(592, 230, '10 electrons, 10 different addresses', { size: 16 }),
		n2: text(592, 270, 'at most 2 per orbital', { size: 16 }),
		n3: text(592, 310, 'so shell $n$ holds $2n^2$', { size: 16, tone: 'result' })
	};
}

// ── step 7: your turn ────────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				q: text(400, 70, '$n = 3$, $l = 1$: how many electrons?', { size: 20 }),
				boxes: orbitalBoxes(198, 180, ['3s', '3p', '3d'], [1, 3, 5], [0, revealed ? 6 : 0, 0], {
					size: 40,
					highlight: [1]
				}),
				rule: text(
					400,
					330,
					revealed
						? '3 orbitals × 2 = 6 electrons'
						: 'rules: $l$ → $2l + 1$ orbitals, 2 electrons in each',
					{ size: 17, tone: revealed ? 'result' : 'muted' }
				)
			}
		},
		metrics: {
			n: '3',
			l: '1',
			ml: revealed ? '−1, 0, +1' : '?',
			ms: revealed ? '±½' : '?'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		addr: table(
			70,
			50,
			[
				['electron', '$n$', '$l$', '$m_l$', '$m_s$'],
				['meaning', 'shell', 'shape', 'orbital', 'spin'],
				['values', '1, 2, 3, …', '0 to $n - 1$', '$-l$ to $+l$', '±½']
			],
			{ colW: [120, 130, 140, 140, 130], rowH: 44 }
		),
		pauli: panel(
			120,
			240,
			560,
			[
				'No two electrons share all four numbers',
				'→ at most 2 electrons per orbital',
				'→ $2n^2$ electrons per shell'
			],
			{ title: 'Pauli', size: 17, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'quantum-numbers',
	title: 'Quantum numbers: an electron’s address',
	summary:
		'Every student in a hostel has a floor, a wing, a room and a bed. Every electron in an atom has an address of four quantum numbers, and no two electrons share one.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['orbitals'],
	metrics: [
		{ key: 'n', label: 'n' },
		{ key: 'l', label: 'l' },
		{ key: 'ml', label: 'mₗ' },
		{ key: 'ms', label: 'mₛ' }
	],
	goals: [
		{ text: 'Use the principal quantum number $n$ for the shell', step: 2 },
		{
			text: 'Use $l$ (from 0 to $n - 1$) for the subshell’s shape and $m_l$ (from $-l$ to $+l$) for the orbital',
			step: 3
		},
		{ text: 'Decide whether a set of quantum numbers is allowed', step: 4 },
		{
			text: 'Use the spin quantum number $m_s = \\pm\\tfrac{1}{2}$ and the Pauli exclusion principle',
			step: 5
		},
		{ text: 'Count how many electrons can share some of the quantum numbers', step: 7 }
	],
	steps: [
		{
			short: 'An address',
			chapter: 'problem',
			title: 'How do you tell neon’s 10 electrons apart?',
			body: [
				'In “Orbitals” you saw that each orbital holds up to 2 electrons. Neon has 10 electrons in five orbitals: 1s, 2s and three 2p. How can you name each one, so that no two get mixed up?',
				'Think of a student in a hostel. Their address is a floor, a wing, a room, and a bed in that room, and each room has two beds. <b>Electrons get a four-part address too.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The four numbers in an electron’s address are its <b>quantum numbers</b>.'
			},
			changes: ['+ neon’s orbital boxes', '+ a hostel address, and an electron’s unknown one'],
			metrics: { n: '?', l: '?', ml: '?', ms: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Shell: n',
			chapter: 'explore',
			title: 'The first number, $n$: the shell',
			body: [
				'The first quantum number is the one Bohr used: the <b>principal quantum number</b> $n = 1, 2, 3, \\ldots$ It names the shell. A bigger $n$ means a bigger orbital, further from the nucleus, with more energy. Drag the slider.',
				'Shell $n$ has $n$ subshells: shell 1 has only s, shell 2 has s and p, shell 3 adds d, shell 4 adds f. That is $n^2$ orbitals in all.'
			],
			callout: {
				kind: 'tip',
				text: 'The floor of the hostel is $n$: higher floors are further from the ground and take more energy to reach.'
			},
			changes: ['− neon and the hostel table', '+ the boxes of one shell', '+ slider: n'],
			metrics: shell(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'n', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: shell(2).scene,
			live: (v) => shell(Number(v.n))
		},
		{
			short: 'Shape and orbital',
			chapter: 'derive',
			title: '$l$ for the shape, $m_l$ for the orbital',
			body: [
				'The second number, $l$, names the <b>shape</b>: $l = 0$ is s, 1 is p, 2 is d, 3 is f. It runs from 0 up to $n - 1$, which is why shell 2 has s and p only.',
				'The third number, $m_l$, picks <b>one orbital</b> in that subshell, by its direction. It runs from $-l$ to $+l$ in whole steps. For p ($l = 1$) that gives $-1, 0, +1$: three p orbitals. For d ($l = 2$), five values: five d orbitals. A subshell always has $2l + 1$ orbitals.'
			],
			callout: {
				kind: 'insight',
				text: 'These rules come out of the mathematics of electron waves. They are the reason for 1 s, 3 p, 5 d and 7 f orbitals.'
			},
			changes: ['− shell boxes and slider', '+ table of l and mₗ', '+ the three rules'],
			metrics: { n: '1, 2, 3, …', l: '0 to n − 1', ml: '−l to +l', ms: '?' },
			scene: { entities: rulesScene() }
		},
		{
			short: 'Which is wrong?',
			chapter: 'predict',
			title: 'Which address can’t exist?',
			body: [
				'Here are four sets of the first three quantum numbers. Three of them are real orbitals. Use the rules on the right: which one can’t exist?'
			],
			revealBody: [
				'<b>C.</b> For $n = 2$, $l$ can only be 0 or 1, so $l = 2$ (a d orbital) is impossible: there is no 2d subshell. A is the 1s orbital, B one of the 2p orbitals and D one of the 3d orbitals.'
			],
			callout: {
				kind: 'warn',
				text: '$l$ is always <b>less than</b> $n$, never equal to it. Zero is allowed for $l$ and $m_l$, and $m_l$ can be negative.'
			},
			changes: [
				'− table of l and mₗ',
				'~ rules move right',
				'+ four addresses to check',
				'~ (after you answer) the impossible one'
			],
			metrics: check(false).metrics,
			predict: {
				question: 'Which set can’t exist?',
				choices: [
					{
						text: 'A: $n = 1$, $l = 0$, $m_l = 0$',
						hint: 'Zeros are fine. $l = 0$ is an s orbital, and $m_l = 0$ is its only value: this is 1s.'
					},
					{
						text: 'B: $n = 2$, $l = 1$, $m_l = -1$',
						hint: 'For $l = 1$, $m_l$ can be $-1$, 0 or $+1$. Negative values are fine: this is a 2p orbital.'
					},
					{ text: 'C: $n = 2$, $l = 2$, $m_l = 0$', correct: true },
					{
						text: 'D: $n = 3$, $l = 2$, $m_l = -2$',
						hint: 'For $n = 3$, $l$ can be 0, 1 or 2, and for $l = 2$, $m_l$ runs from $-2$ to $+2$: this is a 3d orbital.'
					}
				]
			},
			scene: check(false).scene,
			live: ({ revealed }) => check(revealed === true)
		},
		{
			short: 'Spin',
			chapter: 'explore',
			title: 'The fourth number: spin, and Pauli’s rule',
			body: [
				'Each electron also behaves like a tiny magnet that points either up or down. This property is called <b>spin</b>, and the fourth quantum number, $m_s$, is $+\\tfrac{1}{2}$ (up) or $-\\tfrac{1}{2}$ (down). Switch electron 2’s spin.',
				'In 1925 Wolfgang Pauli found the rule: <b>no two electrons in an atom have all four quantum numbers the same</b>. Two electrons in one orbital already share $n$, $l$ and $m_l$, so they must have opposite spins. That is why an orbital holds <b>at most 2 electrons</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Spin is not the electron turning like a top. It is a built-in property, like charge, that makes it act like a magnet pointing up or down. The two beds in each hostel room are up and down.'
			},
			changes: [
				'− tables and rules',
				'+ one orbital with two electrons',
				'+ toggle: electron 2’s spin'
			],
			metrics: spin('opposite').metrics,
			interact: {
				kind: 'toggle',
				key: 'spin',
				label: 'Electron 2',
				value: 'opposite',
				options: [
					{ value: 'opposite', label: 'opposite spins' },
					{ value: 'same', label: 'same spin' }
				]
			},
			scene: spin('opposite').scene,
			live: (v) => spin(String(v.spin))
		},
		{
			short: 'Neon’s addresses',
			chapter: 'derive',
			title: 'Neon: ten electrons, ten addresses',
			body: [
				'Here is every electron in neon with its four quantum numbers. Look down the list: <b>no two rows are the same</b>. The two electrons in each orbital differ only in spin.',
				'Pauli’s rule gives the capacities you found in “Orbitals”: 2 electrons per orbital, $2(2l + 1)$ per subshell (2 for s, 6 for p, 10 for d, 14 for f), and $2n^2$ per shell.'
			],
			callout: {
				kind: 'concept',
				text: 'Neon’s 10 electrons fill shells 1 and 2 exactly: $2 + 8$. That full set makes neon a noble gas.'
			},
			changes: ['− single orbital', '+ table of neon’s ten addresses', '+ neon’s orbital boxes'],
			metrics: { n: '1, 2', l: '0, 1', ml: '−1, 0, +1', ms: '±½' },
			scene: { entities: neonTable() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many electrons share $n = 3$ and $l = 1$?',
			body: [
				'In an atom, how many electrons can have $n = 3$ and $l = 1$? Use the rules: which subshell is it, how many orbitals does it have, and how many electrons fit in each?'
			],
			revealBody: [
				'$n = 3$, $l = 1$ is the <b>3p</b> subshell. $m_l$ can be $-1$, 0 or $+1$: three orbitals, each with two electrons of opposite spin. So <b>6 electrons</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Count the free numbers: $m_l$ has $2l + 1$ choices, $m_s$ has 2. Multiply them.'
			},
			changes: [
				'− neon’s table',
				'+ shell 3’s boxes with 3p highlighted',
				'~ (after you answer) 3p fills with 6 electrons'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Electrons with n = 3 and l = 1: …',
				answer: 6,
				tolerance: 0,
				hints: [
					{
						values: [3],
						text: 'That is the number of orbitals. Each one holds two electrons, one of each spin.'
					},
					{ values: [2], text: 'That is one orbital. With $l = 1$, $m_l$ can be −1, 0 or +1.' },
					{
						values: [18],
						text: 'That is the whole of shell 3. Count only the $l = 1$ (p) electrons.'
					},
					{
						values: [9],
						text: 'That is the number of orbitals in shell 3. Count only the p orbitals, then double.'
					}
				],
				otherHint: '$l = 1$ is a p subshell: $m_l = -1, 0, +1$, and each orbital holds 2 electrons.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$n$ (1, 2, 3, …) gives the <b>shell</b>: size and energy.</li><li>$l$ (0 to $n - 1$) gives the <b>shape</b>: 0 s, 1 p, 2 d, 3 f.</li><li>$m_l$ ($-l$ to $+l$) picks the <b>orbital</b>: $2l + 1$ of them in a subshell.</li><li>$m_s$ ($+\\tfrac{1}{2}$ or $-\\tfrac{1}{2}$) is the <b>spin</b>: up or down.</li><li><b>Pauli exclusion principle:</b> no two electrons in an atom share all four, so each orbital holds at most 2.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: electrons fill the orbitals from the lowest energy upwards, giving every element its configuration, like $1s^2\\,2s^2\\,2p^6$ for neon.'
			},
			changes: ['− shell 3’s boxes', '+ the full address table', '+ Pauli’s rule'],
			metrics: { n: 'shell', l: 'shape', ml: 'orbital', ms: 'spin' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which value of $l$ means a d subshell?',
			choices: [{ text: '1' }, { text: '3' }, { text: '2', correct: true }, { text: '0' }],
			explain: '$l = 0, 1, 2, 3$ means s, p, d, f.'
		},
		{
			kind: 'number',
			question: 'How many orbitals are in a subshell with $l = 3$?',
			answer: 7,
			unit: 'orbitals',
			explain: '$m_l$ runs from $-3$ to $+3$: $2l + 1 = 7$ orbitals (an f subshell).'
		},
		{
			kind: 'choice',
			question: 'Two electrons share the same orbital. Which quantum number must be different?',
			choices: [{ text: '$m_s$', correct: true }, { text: '$n$' }, { text: '$l$' }],
			explain:
				'Same orbital means the same $n$, $l$ and $m_l$; by Pauli, the spins $m_s$ must differ.'
		}
	]
};

export default lesson;
