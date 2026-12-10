import type { Entity, Tone } from '@dfs/engine';
import { chart, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/08-entropy.md
 * No physics kit yet: cups and the fridge are polygons and rects, gas
 * particles and atoms are counters, energy packets are small counters that
 * slide between two blocks. Persistent ids: p0–p3 (gas particles), pk0–pk5
 * (energy packets), at* (atoms), blk* (blocks).
 *
 * Numbers: chance all N on one side = 1/2^N; ways to split = C(N, k).
 * Two blocks of 3 atoms sharing 6 packets: one block with q packets has
 * (q+1)(q+2)/2 ways; splits 6..0 → 28, 63, 90, 100, 90, 63, 28 (total 462).
 * Tea 350 K → room 300 K, Q = 2100 J: −6.0 + 7.0 = +1.0 J/K.
 * Freezer: 33 400 J at 273 K → −122.3 J/K; kitchen 43 400 J at 300 K → +144.7 J/K.
 */

type Entities = Record<string, Entity>;

const PT: Tone[] = ['error', 'blue', 'teal', 'accent'];
const NAMES = ['a', 'b', 'c', 'd'];

/** C(n, k) */
function choose(n: number, k: number): number {
	let r = 1;
	for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
	return Math.round(r);
}
/** 1048576 → "1 048 576" */
const grp = (n: number) => n.toLocaleString('en-US').replace(/,/g, ' ');
/** For KaTeX: 1048576 → "1\,048\,576" */
const grpK = (n: number) => n.toLocaleString('en-US').replace(/,/g, '\\,');

// ── Cup of tea ──────────────────────────────────────────────────────────────
function cup(id: string, cx: number, by: number, steam: boolean): Entities {
	const out: Entities = {
		[`${id}`]: polygon([cx - 55, by - 110, cx - 45, by, cx + 45, by, cx + 55, by - 110], {
			open: true,
			width: 3
		}),
		[`${id}Tea`]: polygon([cx - 52, by - 85, cx - 44, by - 3, cx + 44, by - 3, cx + 52, by - 85], {
			tone: 'accent',
			fill: 0.45,
			width: 0
		}),
		[`${id}H`]: polygon([cx + 52, by - 92, cx + 74, by - 86, cx + 72, by - 44, cx + 47, by - 36], {
			open: true,
			width: 3
		})
	};
	if (steam)
		[-25, 0, 25].forEach((dx, i) => {
			const x = cx + dx;
			out[`${id}S${i}`] = polygon(
				[x, by - 118, x - 6, by - 128, x, by - 138, x + 6, by - 148, x, by - 158],
				{ open: true, width: 2, tone: 'muted' }
			);
		});
	return out;
}

// ── Step 1: the two films ───────────────────────────────────────────────────
function films(): Entities {
	return {
		cardL: rect(40, 60, 340, 280, { tone: 'muted', fill: 0, width: 2 }),
		cardR: rect(420, 60, 340, 280, { tone: 'muted', fill: 0, width: 2 }),
		cardLT: text(210, 85, 'happens', { size: 18, tone: 'result' }),
		cardRT: text(590, 85, 'never happens', { size: 18, tone: 'error' }),
		...cup('cupL', 160, 290, true),
		...cup('cupR', 540, 290, false),
		teaL: text(160, 318, 'tea: 77 °C', { size: 15 }),
		teaR: text(540, 318, 'tea: 75 °C', { size: 15 }),
		roomL: text(305, 125, 'room: 27 °C', { size: 15, tone: 'muted' }),
		roomR: text(685, 125, 'room: 27 °C', { size: 15, tone: 'muted' }),
		arL: segment(245, 230, 345, 230, { width: 4, arrow: 'end', tone: 'error' }),
		arR: segment(725, 230, 625, 230, { width: 4, arrow: 'end', tone: 'error' }),
		arLT: text(295, 208, '2100 J', { size: 15, tone: 'error' }),
		arRT: text(675, 208, '2100 J', { size: 15, tone: 'error' }),
		q1: text(400, 375, 'Energy is conserved both ways.', { size: 20 }),
		q2: text(400, 410, 'So why only one?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: four particles in a box ─────────────────────────────────────────
const GAS: [number, number, number][] = [
	[110, 175, 40],
	[300, 195, 150],
	[160, 285, 300],
	[320, 280, 210]
];

function gasBox(revealed: boolean): Entities {
	const out: Entities = {
		box: rect(60, 120, 320, 210, { width: 3 }),
		div: segment(220, 122, 220, 328, { width: 2, dashed: true, tone: 'muted' }),
		lifted: text(220, 98, 'the wall is lifted', { size: 15, tone: 'muted' }),
		hL: text(140, 352, 'left', { size: 15, tone: 'muted' }),
		hR: text(300, 352, 'right', { size: 15, tone: 'muted' }),
		ask1: text(590, 140, 'Chance all four are on', { size: 22 }),
		ask2: text(590, 172, 'the left at one moment?', { size: 22 }),
		ans: revealed
			? text(
					590,
					270,
					'$\\tfrac12 \\times \\tfrac12 \\times \\tfrac12 \\times \\tfrac12 = \\tfrac1{16}$',
					{ size: 28, tone: 'result' }
				)
			: text(590, 270, '?', { size: 56, tone: 'unknown' })
	};
	GAS.forEach(([x, y, a], i) => {
		const r = (a * Math.PI) / 180;
		out[`p${i}`] = counter(x, y, { r: 14, tone: PT[i], text: NAMES[i] });
		out[`v${i}`] = segment(
			x + 16 * Math.cos(r),
			y - 16 * Math.sin(r),
			x + 44 * Math.cos(r),
			y - 44 * Math.sin(r),
			{ width: 2, arrow: 'end', tone: PT[i] }
		);
	});
	return out;
}

// ── Step 3: all 16 arrangements ─────────────────────────────────────────────
function arrangements(): Entities {
	const out: Entities = {};
	const subsets: number[][] = [[], [], [], [], []]; // by number on the left
	for (let m = 0; m < 16; m++) {
		const n = [0, 1, 2, 3].filter((j) => m & (1 << j)).length;
		subsets[n]!.push(m);
	}
	[4, 3, 2, 1, 0].forEach((k, col) => {
		const list = subsets[k]!;
		const x0 = 35 + col * 150;
		const cx = x0 + 55;
		const hTot = list.length * 42 - 8;
		const top = 236 - hTot / 2;
		const mid = k === 2;
		out[`hd${col}`] = text(cx, 80, `${k} left`, { size: 17, tone: mid ? 'result' : 'ink' });
		out[`ct${col}`] = text(cx, 392, `${list.length} way${list.length > 1 ? 's' : ''}`, {
			size: 17,
			tone: mid ? 'result' : 'muted'
		});
		list.forEach((m, i) => {
			const y = top + i * 42;
			out[`mb${col}_${i}`] = rect(x0, y, 110, 34, { width: 1.5, tone: mid ? 'result' : 'ink' });
			out[`md${col}_${i}`] = segment(x0 + 55, y + 2, x0 + 55, y + 32, {
				width: 1,
				tone: 'muted'
			});
			for (let j = 0; j < 4; j++) {
				const left = (m & (1 << j)) !== 0;
				out[`mp${col}_${i}_${j}`] = counter(x0 + (left ? 10 : 60) + j * 12, y + 17, {
					r: 5,
					tone: PT[j]
				});
			}
		});
	});
	return out;
}

// ── Step 4: N particles ─────────────────────────────────────────────────────
function manyParticles(N: number) {
	const ways = Array.from({ length: N + 1 }, (_, k) => choose(N, k));
	const mid = choose(N, N / 2);
	const total = 2 ** N;
	const cats = ways.map((_, k) => (N > 10 && k % 2 ? '' : String(k)));
	const marks = ways.map((_, k) => (k === 0 || k === N ? '1' : k === N / 2 ? grp(mid) : ''));
	return {
		scene: {
			entities: {
				ch: chart(80, 100, 390, 250, cats, [ways], {
					marks,
					max: mid * 1.12,
					highlight: [0, N / 2, N],
					yLabel: 'ways',
					gap: N > 10 ? 0.15 : 0.3
				}),
				chX: text(275, 400, 'number of particles on the left', { size: 15, tone: 'muted' }),
				info: panel(
					495,
					90,
					280,
					[
						`Arrangements: $2^{${N}} = ${grpK(total)}$`,
						`Even split: ${grp(mid)} ways`,
						'All on the left: 1 way',
						`Chance: 1 in ${grp(total)}`
					],
					{ title: `${N} particles`, size: 15, highlight: 3 }
				),
				far: text(640, 300, '100 particles: 1 in $10^{30}$', { size: 16, tone: 'muted' })
			}
		},
		metrics: {
			ways: `${grp(mid)} (even split)`,
			one: `1 in ${grp(total)}`,
			dS: '?'
		}
	};
}

// ── Steps 5, 6, 9: two blocks sharing 6 energy packets ──────────────────────
const PACKETS = 6;
const waysBlock = (q: number) => ((q + 1) * (q + 2)) / 2;
const SPLITS = [6, 5, 4, 3, 2, 1, 0];
const WAYS = SPLITS.map((q) => waysBlock(q) * waysBlock(PACKETS - q)); // 28 … 100 … 28
const TOTAL_WAYS = WAYS.reduce((a, b) => a + b, 0); // 462
const oneSide = `28 in ${TOTAL_WAYS} (${((28 / TOTAL_WAYS) * 100).toFixed(1)} %)`;

const ATOMS_A = [85, 130, 175];
const ATOMS_B = [275, 320, 365];

function blocks(qA: number): Entities {
	const out: Entities = {
		blkA: rect(50, 290, 160, 60, { tone: 'muted', fill: 0.12, width: 2 }),
		blkB: rect(240, 290, 160, 60, { tone: 'muted', fill: 0.12, width: 2 }),
		blkAL: text(130, 375, `A: ${qA} packet${qA === 1 ? '' : 's'}`, { size: 16 }),
		blkBL: text(320, 375, `B: ${PACKETS - qA} packet${PACKETS - qA === 1 ? '' : 's'}`, {
			size: 16
		}),
		blkS: text(225, 200, qA > 3 ? 'A is hotter' : qA === 3 ? 'same temperature' : 'B is hotter', {
			size: 18,
			tone: qA === 3 ? 'result' : 'error'
		}),
		blkKey: text(225, 410, 'big dots: atoms · small dots: energy packets', {
			size: 14,
			tone: 'muted'
		})
	};
	ATOMS_A.forEach((x, i) => (out[`atA${i}`] = counter(x, 320, { r: 14, tone: 'muted' })));
	ATOMS_B.forEach((x, i) => (out[`atB${i}`] = counter(x, 320, { r: 14, tone: 'muted' })));
	for (let i = 0; i < PACKETS; i++) {
		const inA = i < qA;
		const idx = inA ? i : PACKETS - 1 - i;
		const xs = inA ? ATOMS_A : ATOMS_B;
		out[`pk${i}`] = counter(xs[idx % 3]!, 272 - 17 * Math.floor(idx / 3), {
			r: 7,
			tone: 'accent'
		});
	}
	return out;
}

function sharing(qA: number) {
	const wa = waysBlock(qA);
	const wb = waysBlock(PACKETS - qA);
	return {
		scene: {
			entities: {
				...blocks(qA),
				wch: chart(480, 100, 280, 230, SPLITS.map(String), [WAYS], {
					values: true,
					max: 115,
					highlight: [SPLITS.indexOf(qA)],
					yLabel: 'ways for each split'
				}),
				wchX: text(620, 375, 'packets in A', { size: 15, tone: 'muted' })
			}
		},
		metrics: { ways: `${wa} × ${wb} = ${wa * wb}`, one: oneSide, dS: '?' }
	};
}

// ── Step 7: tea in a room ───────────────────────────────────────────────────
function teaRoom(out: boolean) {
	const sign = out ? 1 : -1;
	return {
		scene: {
			entities: {
				room: rect(40, 80, 360, 300, { tone: 'muted', fill: 0, width: 2, dashed: true }),
				roomT: text(220, 108, 'room: 300 K', { size: 16, tone: 'muted' }),
				...cup('cupL', 170, 320, out),
				teaL: text(170, 350, 'tea: 350 K', { size: 16 }),
				arL: out
					? segment(255, 260, 360, 260, { width: 4, arrow: 'end', tone: 'error' })
					: segment(360, 260, 255, 260, { width: 4, arrow: 'end', tone: 'error' }),
				arLT: text(308, 238, '2100 J', { size: 15, tone: 'error' }),
				sums: panel(
					440,
					90,
					330,
					[
						`Tea: $\\Delta S = ${out ? '-' : '+'}2100 \\div 350 = ${out ? '-' : '+'}6.0$ J/K`,
						`Room: $\\Delta S = ${out ? '+' : '-'}2100 \\div 300 = ${out ? '+' : '-'}7.0$ J/K`,
						out ? 'Total: $+1.0$ J/K ✓' : 'Total: $-1.0$ J/K ✗'
					],
					{ title: 'Entropy changes', size: 15, highlight: 2 }
				),
				verdict: text(
					605,
					290,
					out ? 'Total entropy rises: happens' : 'Total would fall: never seen',
					{ size: 18, tone: out ? 'result' : 'error' }
				)
			}
		},
		metrics: {
			ways: 'far too many to count',
			one: 'far too small',
			dS: `${sign > 0 ? '+' : '−'}1.0 J/K`
		}
	};
}

// ── Step 8: a freezer ───────────────────────────────────────────────────────
function freezer(revealed: boolean): Entities {
	const out: Entities = {
		fr: rect(40, 60, 180, 335, { width: 3 }),
		frDiv: segment(40, 170, 220, 170, { width: 3 }),
		frT1: text(130, 84, 'water → ice', { size: 15 }),
		tray: rect(65, 100, 130, 30, { tone: 'blue', fill: 0.4, width: 1.5 }),
		frT2: text(130, 152, '100 g at 0 °C', { size: 15, tone: 'blue' }),
		frT3: text(130, 280, 'fridge', { size: 16, tone: 'muted' }),
		grille: polygon(
			[235, 200, 245, 220, 235, 240, 245, 260, 235, 280, 245, 300, 235, 320, 245, 340],
			{
				open: true,
				width: 2,
				tone: 'error'
			}
		),
		heat: segment(255, 300, 375, 300, { width: 4, arrow: 'end', tone: 'error' }),
		heatT1: text(318, 250, 'heat to the', { size: 15, tone: 'error' }),
		heatT2: text(318, 272, 'kitchen (300 K)', { size: 15, tone: 'error' }),
		plug: text(130, 418, 'electricity in: 10 000 J', { size: 15, tone: 'accent' }),
		ask1: text(600, 100, 'The water’s entropy falls.', { size: 20 }),
		ask2: text(600, 134, 'Is the second law broken?', { size: 20 })
	};
	if (revealed)
		out.sums = panel(
			430,
			190,
			340,
			[
				'Water: $-33\\,400 \\div 273 = -122$ J/K',
				'Kitchen: $+43\\,400 \\div 300 = +145$ J/K',
				'Total: $+22$ J/K ✓'
			],
			{ title: 'Entropy changes', size: 16, highlight: 2 }
		);
	return out;
}

const lesson: LessonInput = {
	id: 'entropy',
	title: 'Entropy: why heat flows only one way',
	summary:
		'A cup of tea cools in the room, but a cool cup never warms itself up from the room, even though energy would be saved either way. Count the ways and find out why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['second-law', 'kinetic-theory'],
	metrics: [
		{ key: 'ways', label: 'Ways W' },
		{ key: 'one', label: 'One side' },
		{ key: 'dS', label: 'Total ΔS' }
	],
	goals: [
		{
			text: 'Find the chance that moving particles all gather on one side, and see it shrink as the number grows',
			step: 4
		},
		{
			text: 'Count the ways energy can be shared, and see that heat flows towards more ways',
			step: 5
		},
		{
			text: 'Use $S = k \\ln W$ and $\\Delta S = Q/T$ to show that total entropy goes up',
			step: 7
		},
		{
			text: 'Explain how a freezer can lower the water’s entropy without breaking the second law',
			step: 8
		}
	],
	steps: [
		{
			short: 'Tea never warms up',
			chapter: 'problem',
			title: 'Why does heat only flow one way?',
			body: [
				'A cup of tea at 77 °C sits in a room at 27 °C. It gives 2100 J of energy to the room and cools by 2 °C. Run the film backwards: the cup takes the 2100 J back from the room and warms up again.',
				'Energy is conserved in both films, so the first law is happy with both. Yet only one ever happens. <b>Why does heat only flow from hot to cold?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The second law says heat flows on its own only from hotter to colder. This lesson finds the reason behind it.'
			},
			changes: ['+ a cup that cools', '+ the same film backwards', '+ the question'],
			metrics: { ways: '?', one: '?', dS: '?' },
			scene: { entities: films() }
		},
		{
			short: 'Four particles',
			chapter: 'predict',
			title: 'Will they all come back?',
			body: [
				'Four gas particles start in the left half of a box. Lift the wall between the halves. The particles zoom about at random, hundreds of metres per second, bouncing off the walls and each other.',
				'You take a snapshot. What is the chance that all four are back in the left half?'
			],
			revealBody: [
				'Each particle is equally likely to be in either half, so it is on the left with chance $\\tfrac12$. All four at once: $\\tfrac12 \\times \\tfrac12 \\times \\tfrac12 \\times \\tfrac12 = \\tfrac1{16}$. <b>Nothing forbids it</b>. With four particles it happens about once in every 16 snapshots.'
			],
			changes: [
				'− the tea cards',
				'+ a box with four moving particles',
				'~ (after you answer) the chance, worked out'
			],
			metrics: { ways: '?', one: '?', dS: '?' },
			predict: {
				question: 'Chance all four are in the left half…',
				choices: [
					{
						text: 'zero: once spread out, gas can never gather again',
						hint: 'No law pushes the particles apart. Each one moves at random, so sometimes all four happen to be on the left.'
					},
					{
						text: '1 in 2',
						hint: 'That is the chance for one particle. All four must be on the left at the same moment.'
					},
					{ text: '1 in 16', correct: true },
					{
						text: '1 in 4',
						hint: 'Each particle has a chance of $\\tfrac12$. Multiply four halves together.'
					}
				]
			},
			scene: { entities: gasBox(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: gasBox(true) },
							metrics: { ways: '1 (all left)', one: '1 in 16', dS: '?' }
						}
					: {}
		},
		{
			short: 'List every way',
			chapter: 'derive',
			title: 'Count the arrangements',
			body: [
				'Each particle is left or right, so four particles have $2 \\times 2 \\times 2 \\times 2 = 16$ arrangements. Each exact arrangement, saying where every particle is, is a <b>microstate</b>. All 16 are equally likely.',
				'What you can measure is only how many are on the left: a <b>macrostate</b>. “All 4 left” has 1 microstate. “2 and 2” has 6. So an even split turns up $\\tfrac{6}{16}$ of the time, six times as often as all on one side.'
			],
			callout: {
				kind: 'tip',
				text: 'The particles don’t prefer to spread out. There are far more ways to be spread out.'
			},
			changes: ['− the box', '+ all 16 arrangements, grouped by how many are on the left'],
			metrics: { ways: '6 for 2 and 2', one: '1 in 16', dS: '?' },
			scene: { entities: arrangements() }
		},
		{
			short: 'More particles',
			chapter: 'explore',
			title: 'More particles, far fewer chances',
			body: [
				'Drag the slider to add particles. The middle of the chart towers over the ends. With 20 particles there are 184 756 ways to split them evenly, and still only 1 way to have all on the left: a chance of 1 in 1 048 576.',
				'The air in a room has more than $10^{27}$ particles. <b>All of it gathering in one half is not forbidden, only so unlikely that it never happens</b>, not in the whole age of the universe.'
			],
			callout: {
				kind: 'insight',
				text: 'This is what “only one way” really means. The other way is possible, but its chance is far too small to ever see.'
			},
			changes: ['− the 16 boxes', '+ chart of ways for each split', '+ particle slider'],
			metrics: manyParticles(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Particles N', min: 2, max: 20, step: 2, value: 4 }]
			},
			scene: manyParticles(4).scene,
			live: (v) => {
				const n = Math.round(Number(v.n) / 2) * 2;
				return manyParticles(Math.min(20, Math.max(2, n)));
			}
		},
		{
			short: 'Sharing energy',
			chapter: 'explore',
			title: 'Heat flows towards more ways',
			body: [
				'Make a tiny model of a solid. Block A and block B each have 3 atoms, and they share 6 packets of energy. A packet can sit on any atom, and packets hop between atoms at random. Start with all 6 in A: A is hot, B is cold.',
				'Drag the slider to move packets into B. Count the ways for each block, then multiply: 28 ways with all 6 in A, but <b>100 ways with 3 in each</b>. Random hops take the blocks towards the splits with the most ways. That is heat flowing from hot to cold.'
			],
			callout: {
				kind: 'tip',
				text: 'With 3 atoms, $q$ packets can sit in $(q+1)(q+2)/2$ ways: 1 packet in 3 ways, 2 packets in 6, 3 packets in 10.'
			},
			changes: [
				'− the particle chart',
				'+ two blocks sharing 6 energy packets',
				'+ chart of ways for each split',
				'+ packet slider'
			],
			metrics: sharing(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'q', label: 'Packets in A', min: 0, max: 6, step: 1, value: 6 }]
			},
			scene: sharing(6).scene,
			live: (v) => sharing(Math.min(6, Math.max(0, Math.round(Number(v.q)))))
		},
		{
			short: 'Entropy',
			chapter: 'derive',
			title: 'Entropy counts the ways: $S = k \\ln W$',
			body: [
				'The number of ways is so useful that it gets a name. <b>Entropy</b> $S$ is a measure of how many ways $W$ a thing’s particles and energy can be arranged: $S = k \\ln W$, where $k$ is Boltzmann’s constant.',
				'$\\ln$ is the natural logarithm. It turns multiplying into adding: the ways of two blocks multiply, $10 \\times 10$, so their entropies add. Going from 28 ways to 100, the entropy of the two blocks rose.'
			],
			callout: {
				kind: 'warn',
				text: 'Entropy is not “mess”. A shuffled pack of cards has the same entropy as a sorted one. Entropy counts the ways the particles and their energy can be arranged, which you cannot see.'
			},
			changes: ['− the ways chart', '+ entropy working', '+ $S = k \\ln W$'],
			metrics: { ways: '100', one: oneSide, dS: '+1.28 k for the two blocks' },
			scene: {
				entities: {
					...blocks(3),
					logs: panel(
						440,
						70,
						335,
						[
							'Start (6, 0): $W = 28$, $\\ln 28 = 3.33$',
							'Even (3, 3): $W = 10 \\times 10 = 100$',
							'$\\ln 100 = \\ln 10 + \\ln 10 = 4.61$',
							'Entropy went up by $1.28\\,k$'
						],
						{ title: 'Count, then take the log', size: 16, highlight: 3 }
					),
					big: text(610, 310, '$S = k \\ln W$', { size: 36, tone: 'result' }),
					kVal: text(610, 365, '$k = 1.38 \\times 10^{-23}$ J/K', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Heat and entropy',
			chapter: 'derive',
			title: 'Clausius’s shortcut: $\\Delta S = Q/T$',
			body: [
				'You can’t count the ways for a real cup: it has around $10^{25}$ particles. Rudolf Clausius found a shortcut. When heat $Q$ flows into something at kelvin temperature $T$, its entropy rises by $\\Delta S = Q/T$. A cold thing gains more entropy from the same heat, because to it the extra energy is a bigger share.',
				'Switch the direction. Tea to room: the total entropy <b>rises by 1.0 J/K</b>. Room to tea: it would fall. The second law says the total entropy of everything involved never falls.'
			],
			callout: {
				kind: 'insight',
				text: 'The tea loses only 2 °C, so its temperature barely changes and $Q/T$ works. For bigger changes you add up small steps.'
			},
			changes: ['− the blocks', '+ tea in a room', '+ entropy sums', '+ direction switch'],
			metrics: teaRoom(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Heat flows',
				value: 'out',
				options: [
					{ value: 'out', label: 'Tea → room' },
					{ value: 'in', label: 'Room → tea' }
				]
			},
			scene: teaRoom(true).scene,
			live: (v) => teaRoom(String(v.dir) !== 'in')
		},
		{
			short: 'Making ice',
			chapter: 'predict',
			title: 'Does a freezer break the law?',
			body: [
				'Put 100 g of water at 0 °C in the freezer. It turns to ice, giving out 33 400 J of heat at 273 K. Its entropy falls by 122 J/K: ice has far fewer ways to arrange its particles than water. Does this break the second law?'
			],
			revealBody: [
				'No. The fridge uses 10 000 J of electricity and dumps <b>all</b> the energy, $33\\,400 + 10\\,000 = 43\\,400$ J, into the kitchen at 300 K. The kitchen gains 145 J/K. In total, entropy still rises by 22 J/K.'
			],
			callout: {
				kind: 'warn',
				text: 'Entropy can fall in one place, like the water, if it rises by more somewhere else. The second law is about the total of everything involved.'
			},
			changes: ['− the tea', '+ a freezer making ice', '~ (after you answer) the entropy sums'],
			metrics: { ways: '?', one: '?', dS: '?' },
			predict: {
				question: 'Water freezing in a freezer loses entropy. So…',
				choices: [
					{
						text: 'the second law is broken inside every freezer',
						hint: 'The fridge puts heat out of the back into the kitchen. Count the kitchen too.'
					},
					{
						text: 'the kitchen gains even more entropy, so the total still rises',
						correct: true
					},
					{
						text: 'ice has more entropy than water, so nothing fell',
						hint: 'In ice the particles are locked in a pattern. That leaves far fewer ways than in water.'
					},
					{
						text: 'entropy only counts for gases, not water',
						hint: 'Entropy counts ways for anything: gases, liquids and solids.'
					}
				]
			},
			scene: { entities: freezer(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: freezer(true) },
							metrics: { ways: '?', one: '?', dS: '+22 J/K' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Particles and energy move at random. Spread-out arrangements have <b>far more ways</b> than bunched-up ones, so they are what you see.</li><li>All of a room’s air in one half is not forbidden, only unimaginably unlikely.</li><li>Heat flows from hot to cold because that sharing has more ways.</li><li><b>Entropy</b> counts the ways: $S = k \\ln W$. Heat $Q$ into something at $T$ raises its entropy by $Q/T$.</li><li><b>Second law:</b> the total entropy of everything involved never falls. It can fall in one place if it rises more elsewhere.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: every warm thing glows, mostly in infrared. How does that glow depend on temperature?'
			},
			changes: ['− the freezer', '+ blocks at 3 and 3', '+ recap card'],
			metrics: { ways: '100', one: oneSide, dS: 'always ≥ 0 in total' },
			scene: {
				entities: {
					...blocks(3),
					rules: panel(
						440,
						70,
						330,
						[
							'Spread out: far more ways',
							'Heat flows towards more ways',
							'$S = k \\ln W$',
							'$\\Delta S = Q/T$ for heat $Q$ at $T$',
							'Total entropy never falls'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which statement agrees with the second law?',
			choices: [
				{
					text: 'One object’s entropy can fall, but the total entropy of everything involved never falls',
					correct: true
				},
				{ text: 'The entropy of every object always rises' },
				{ text: 'Total entropy can fall, as long as energy is conserved' },
				{ text: 'Entropy only changes when the temperature changes' }
			],
			explain:
				'Freezing water loses entropy, but the warm kitchen gains more. Only the total, over everything involved, can never fall.'
		},
		{
			kind: 'number',
			question:
				'600 J of heat flows into a large block at a steady 300 K. By how much does its entropy rise?',
			answer: 2,
			unit: 'J/K',
			explain: 'Clausius: $\\Delta S = Q \\div T = 600 \\div 300 = 2$ J/K.'
		}
	]
};

export default lesson;
