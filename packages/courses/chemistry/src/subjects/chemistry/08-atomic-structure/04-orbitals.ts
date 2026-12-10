import type { Entity, Tone } from '@dfs/engine';
import { orbital, type OrbitalEntity } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/04-orbitals.md
 * Hydrogen 1s: most likely distance a₀ = 52.9 pm (40 scene units here); 90% inside
 * r = 2.66 a₀ = 141 pm (106 units; the kit draws an s orbital at 0.8 r, so r = 133).
 * Snapshot distances: r = −(a₀/2) ln(u₁u₂u₃) (P(r) ∝ r² e^{−2r/a₀}), fixed seed.
 * Shell n: 1 + 3 + 5 + … = n² orbitals, 2n² electrons (2, 8, 18, 32).
 * dxz and dyz are drawn with the kit's dxy shape (the kit has dxy, dx2y2, dz2).
 */

type Entities = Record<string, Entity>;

const CX = 230;
const CY = 210;
const A0 = 40;

/** 300 fixed snapshot positions round the nucleus. */
const SNAPS: [number, number][] = (() => {
	let seed = 12345;
	const rnd = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	const out: [number, number][] = [];
	while (out.length < 300) {
		const r = -(A0 / 2) * Math.log(rnd() * rnd() * rnd());
		const a = 2 * Math.PI * rnd();
		if (r < 160) out.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
	}
	return out;
})();

function dots(n: number): Entities {
	const e: Entities = {};
	SNAPS.forEach(([x, y], i) => {
		e[`d${i}`] = circle(x, y, 2.5, { tone: 'blue', filled: true, alpha: i < n ? 0.75 : 0 });
	});
	return e;
}

// ── step 1: Bohr's circle crossed out ────────────────────────────────────────
function puzzle(): Entities {
	return {
		nuc: counter(CX, CY, { r: 13, tone: 'error', text: '+' }),
		path: circle(CX, CY, 110, { tone: 'muted', dashed: true }),
		el: counter(CX + 78, CY - 78, { r: 9, tone: 'blue', text: '' }),
		x1: segment(CX - 130, CY - 130, CX + 130, CY + 130, { width: 4, tone: 'error', alpha: 0.7 }),
		x2: segment(CX - 130, CY + 130, CX + 130, CY - 130, { width: 4, tone: 'error', alpha: 0.7 }),
		bohrL: text(CX, 375, 'Bohr: on a circle', { size: 16 }),
		t1: text(590, 110, 'Bohr (1913): on a circle, 52.9 pm out', { size: 16 }),
		t2: text(590, 160, 'Heisenberg (1927): no exact path', { size: 16 }),
		t3: text(590, 250, 'So where is the electron?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: snapshots ────────────────────────────────────────────────────────
function snapshots(nRaw: number) {
	const n = Math.min(300, Math.max(20, Math.round(nRaw / 20) * 20));
	return {
		scene: {
			entities: {
				...dots(n),
				nuc: counter(CX, CY, { r: 6, tone: 'error', text: '' }),
				s1: text(590, 100, 'each dot: where one snapshot', { size: 16 }),
				s1b: text(590, 125, 'found the electron', { size: 16 }),
				s2: text(590, 175, `${n} snapshots`, { size: 20, tone: 'blue' }),
				s3: text(590, 235, 'most likely distance: 52.9 pm', { size: 16 }),
				s4: text(590, 270, 'Bohr’s radius!', { size: 17, tone: 'result' }),
				bar: segment(CX + 20, 410, CX + 20 + A0, 410, { width: 3 }),
				barL: text(CX + 40, 390, '52.9 pm', { size: 14 })
			}
		},
		metrics: { orb: '?', n: '1', count: '?', cap: '?' }
	};
}

// ── step 3: the 1s boundary ──────────────────────────────────────────────────
function sOrbital(): Entities {
	return {
		...dots(300),
		nuc: counter(CX, CY, { r: 6, tone: 'error', text: '' }),
		s1: orbital(CX, CY, 's', { r: 133, tone: 'blue' }),
		s1L: text(CX, 400, '1s orbital: 90% of the dots inside', { size: 16, tone: 'blue' }),
		r1: text(620, 100, 'radius 141 pm', { size: 17 }),
		r2: text(620, 150, 's orbitals are spheres', { size: 17 }),
		o1: orbital(540, 290, 's', { r: 20, tone: 'blue' }),
		o2: orbital(610, 290, 's', { r: 32, tone: 'blue' }),
		o3: orbital(700, 290, 's', { r: 45, tone: 'blue' }),
		o1L: text(540, 355, '1s', { size: 16 }),
		o2L: text(610, 355, '2s', { size: 16 }),
		o3L: text(700, 355, '3s', { size: 16 }),
		big: text(620, 400, 'bigger for higher $n$ (not to scale)', { size: 14, tone: 'muted' })
	};
}

// ── step 4: p orbitals ───────────────────────────────────────────────────────
const P: Record<string, { shape: OrbitalEntity['shape']; name: string; dir: string }> = {
	px: { shape: 'px', name: '$2p_x$', dir: 'two lobes along the $x$ axis' },
	py: { shape: 'py', name: '$2p_y$', dir: 'two lobes along the $y$ axis' },
	pz: { shape: 'pz', name: '$2p_z$', dir: 'two lobes along the $z$ axis' }
};

function pOrbitals(key: string) {
	const all = key === 'all';
	const one = P[key] ?? P.px!;
	const e: Entities = {
		pa: orbital(250, 225, all ? 'px' : one.shape, { r: 120, axes: true, tone: 'teal' }),
		pb: orbital(250, 225, 'py', { r: 120, tone: 'teal', alpha: all ? 1 : 0 }),
		pc: orbital(250, 225, 'pz', { r: 120, tone: 'teal', alpha: all ? 1 : 0 }),
		t1: text(600, 90, all ? 'all three 2p orbitals' : one.name, { size: 22, tone: 'teal' }),
		t2: text(600, 140, all ? 'along $x$, $y$ and $z$' : one.dir, { size: 16 }),
		t3: text(600, 185, 'zero chance at the nucleus', { size: 16 }),
		t4: text(600, 260, 'three p orbitals, at right angles', { size: 16 }),
		t5: text(600, 300, 'from shell $n = 2$ up', { size: 16, tone: 'muted' })
	};
	return {
		scene: { entities: e },
		metrics: { orb: all ? '2p (all three)' : `2${key}`, n: '2', count: '4', cap: '8' }
	};
}

// ── step 5: d orbitals ───────────────────────────────────────────────────────
function dOrbitals(): Entities {
	const D: [OrbitalEntity['shape'], string][] = [
		['dxy', '$d_{xy}$'],
		['dxy', '$d_{xz}$'],
		['dxy', '$d_{yz}$'],
		['dx2y2', '$d_{x^2-y^2}$'],
		['dz2', '$d_{z^2}$']
	];
	const e: Entities = {
		note: text(400, 325, '$d_{xz}$ and $d_{yz}$: the same clover as $d_{xy}$, in other planes', {
			size: 16
		}),
		from: text(400, 375, 'five d orbitals, from shell $n = 3$ up', { size: 16, tone: 'muted' })
	};
	D.forEach(([shape, name], i) => {
		const x = 90 + 155 * i;
		e[`d${i}`] = orbital(x, 190, shape, { r: 55, tone: 'accent' });
		e[`dL${i}`] = text(x, 275, name, { size: 17 });
	});
	return e;
}

// ── step 6: counting orbitals ────────────────────────────────────────────────
function boxRow(y: number, k: number, name: string, tone: Tone, prefix: string): Entities {
	const e: Entities = { [`${prefix}L`]: text(330, y + 18, name, { size: 16, anchor: 'end' }) };
	for (let i = 0; i < k; i++)
		e[`${prefix}${i}`] = rect(345 + 42 * i, y, 36, 36, { tone, fill: 0.35 });
	return e;
}

function counting(revealed: boolean) {
	const e: Entities = {
		tab: table(
			100,
			70,
			[
				['shell', 'orbitals', 'how many'],
				['$n = 1$', '1s', '1'],
				['$n = 2$', '2s, three 2p', '4'],
				revealed ? ['$n = 3$', '3s, three 3p, five 3d', '9'] : ['$n = 3$', '?', '?']
			],
			{ colW: [140, 320, 140], rowH: 44, highlightRow: revealed ? 3 : undefined }
		)
	};
	if (revealed)
		Object.assign(
			e,
			boxRow(290, 1, '3s', 'blue', 'bs'),
			boxRow(335, 3, '3p', 'teal', 'bp'),
			boxRow(380, 5, '3d', 'accent', 'bd')
		);
	return {
		scene: { entities: e },
		metrics: {
			orb: '3s, 3p, 3d',
			n: '3',
			count: revealed ? '9' : '?',
			cap: revealed ? '18' : '?'
		}
	};
}

// ── step 7: n² as a square ───────────────────────────────────────────────────
function square(): Entities {
	const tones: Tone[] = ['blue', 'teal', 'accent', 'unknown'];
	const e: Entities = {};
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++)
			e[`sq${r}${c}`] = rect(60 + 60 * c, 90 + 60 * r, 60, 60, {
				tone: tones[Math.max(r, c)]!,
				fill: 0.4
			});
	const names = ['s 1', 'p 3', 'd 5', 'f 7'];
	names.forEach((t, k) => {
		e[`bandL${k}`] = text(320, 120 + 60 * k, t, { size: 16, tone: tones[k]!, anchor: 'start' });
	});
	e.sum = text(180, 375, '$1 + 3 + 5 + 7 = 16 = 4^2$', { size: 18 });
	e.tab = table(
		420,
		90,
		[
			['shell', 'orbitals', 'electrons'],
			['1', '1', '2'],
			['2', '4', '8'],
			['3', '9', '18'],
			['4', '16', '32']
		],
		{ colW: [110, 110, 120], rowH: 44 }
	);
	e.rule = text(590, 375, 'electrons $= 2n^2$', { size: 18, tone: 'result' });
	return e;
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		r1: orbital(180, 110, 's', { r: 50, tone: 'blue' }),
		r2: orbital(400, 110, 'px', { r: 50, tone: 'teal' }),
		r3: orbital(620, 110, 'dxy', { r: 50, tone: 'accent' }),
		r1L: text(180, 190, 's: 1 sphere', { size: 16 }),
		r2L: text(400, 190, 'p: 3 dumbbells', { size: 16 }),
		r3L: text(620, 190, 'd: 5 clovers', { size: 16 }),
		rules: panel(
			120,
			222,
			560,
			[
				'Orbital: where the electron is 90% of the time',
				'Each orbital holds up to 2 electrons',
				's from $n = 1$, p from $n = 2$, d from $n = 3$',
				'Shell $n$: $n^2$ orbitals, up to $2n^2$ electrons'
			],
			{ title: 'Rules', size: 16, lineH: 38 }
		)
	};
}

const lesson: LessonInput = {
	id: 'orbitals',
	title: 'Orbitals: s, p and d clouds',
	summary:
		'An electron has no path, but it does have favourite places. Take thousands of snapshots and they build a cloud with a shape, a sphere, a dumbbell or a clover, called an orbital.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['wave-particle-electron'],
	metrics: [
		{ key: 'orb', label: 'Orbital' },
		{ key: 'n', label: 'Shell' },
		{ key: 'count', label: 'Orbitals in shell' },
		{ key: 'cap', label: 'Electrons held' }
	],
	goals: [
		{
			text: 'Describe an orbital as the region where an electron is found 90% of the time',
			step: 3
		},
		{ text: 'Describe s orbitals as spheres that grow with $n$', step: 3 },
		{ text: 'Describe the three p orbitals as dumbbells at right angles', step: 4 },
		{ text: 'Recognise the five d orbitals', step: 5 },
		{ text: 'Show that shell $n$ has $n^2$ orbitals and holds up to $2n^2$ electrons', step: 7 }
	],
	steps: [
		{
			short: 'Where is it?',
			chapter: 'problem',
			title: 'If the electron has no path, where is it?',
			body: [
				'Bohr drew hydrogen’s electron going round a circle, 52.9 pm from the nucleus. His energy levels were right. But in “Electrons as waves” you saw that an electron in an atom <b>has no exact path</b>: the uncertainty principle forbids it.',
				'So if it isn’t on a circle, where is the electron? Is it anywhere at all, or are some places more likely than others?'
			],
			callout: {
				kind: 'concept',
				text: 'We can’t follow the electron, but we can ask a different question: how likely is it to be found in each place?'
			},
			changes: ['+ Bohr’s circle, crossed out', '+ the question'],
			metrics: { orb: '?', n: '1', count: '?', cap: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Snapshots',
			chapter: 'explore',
			title: 'Take snapshots of the electron',
			body: [
				'Imagine taking a snapshot of a hydrogen atom and marking where the electron is. Each snapshot finds the <b>whole electron at one point</b>. Then take another, and another. Drag the slider.',
				'The dots build a cloud. It is thickest near the nucleus and fades out with no sharp edge. The most likely distance from the nucleus turns out to be 52.9 pm: exactly Bohr’s radius. Bohr’s circle was the electron’s favourite distance, not its path.'
			],
			callout: {
				kind: 'insight',
				text: 'The cloud is a picture of chance, built from many snapshots. The electron is not smeared out like jam over the cloud.'
			},
			changes: ['− Bohr’s circle and electron', '+ snapshot dots', '+ slider: snapshots'],
			metrics: snapshots(300).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'snaps', label: 'Snapshots', min: 20, max: 300, step: 20, value: 300 }]
			},
			scene: snapshots(300).scene,
			live: (v) => snapshots(Number(v.snaps))
		},
		{
			short: 'The s orbital',
			chapter: 'insight',
			title: 'Draw a boundary: the orbital',
			body: [
				'The cloud has no edge, so chemists draw a boundary round the part where the electron is found <b>90% of the time</b>. That region is an <b>orbital</b>. Hydrogen’s lowest one is a sphere, called <b>1s</b>: “1” for shell $n = 1$, “s” for its shape.',
				'Every shell has one s orbital. They are all spheres, and they get <b>bigger</b> as $n$ grows: 2s is larger than 1s, and 3s larger still, so an electron in 3s is usually further out and has more energy.'
			],
			callout: {
				kind: 'concept',
				text: 'An orbital is a region of space where an electron is likely to be found. Each orbital can hold up to 2 electrons. The next lesson shows why.'
			},
			changes: ['+ 1s boundary round the cloud', '+ 1s, 2s and 3s compared', '− slider'],
			metrics: { orb: '1s', n: '1', count: '1', cap: '2' },
			scene: { entities: sOrbital() }
		},
		{
			short: 'p orbitals',
			chapter: 'explore',
			title: 'p orbitals: three dumbbells',
			body: [
				'From shell 2 upwards there is a second shape: the <b>p orbital</b>, two lobes on opposite sides of the nucleus, like a dumbbell. Switch between them.',
				'There are always <b>three p orbitals</b> in a shell, pointing along three directions at right angles: $p_x$, $p_y$ and $p_z$. Each has zero chance of finding the electron exactly at the nucleus, between its lobes.'
			],
			callout: {
				kind: 'warn',
				text: 'The electron doesn’t travel from one lobe to the other through the nucleus. It has no path at all. The two lobes are one orbital, one region where it is likely to be.'
			},
			changes: [
				'− snapshots and spheres',
				'+ p orbital with axes',
				'+ toggle: px, py, pz, all three'
			],
			metrics: pOrbitals('px').metrics,
			interact: {
				kind: 'toggle',
				key: 'p',
				label: 'p orbital',
				value: 'px',
				options: [
					{ value: 'px', label: 'px' },
					{ value: 'py', label: 'py' },
					{ value: 'pz', label: 'pz' },
					{ value: 'all', label: 'all three' }
				]
			},
			scene: pOrbitals('px').scene,
			live: (v) => pOrbitals(String(v.p))
		},
		{
			short: 'd orbitals',
			chapter: 'insight',
			title: 'd orbitals: five clovers',
			body: [
				'From shell 3 upwards there is a third shape: the <b>d orbitals</b>. There are <b>five</b> of them. Four look like four-leaf clovers pointing in different directions; the fifth, $d_{z^2}$, is a dumbbell with a ring round its middle.',
				'From shell 4 there are seven f orbitals too, with even more lobes. Each new shell brings one new shape.'
			],
			callout: {
				kind: 'insight',
				text: 'The transition metals, such as iron and copper, are the elements whose newest electrons go into d orbitals. Their colours come from these d electrons.'
			},
			changes: ['− p orbital', '+ the five d orbitals'],
			metrics: { orb: '3d', n: '3', count: '?', cap: '?' },
			scene: { entities: dOrbitals() }
		},
		{
			short: 'Counting orbitals',
			chapter: 'predict',
			title: 'How many orbitals in shell 3?',
			body: [
				'Shell 1 has one orbital, 1s. Shell 2 has 2s and three 2p orbitals, four in all. Shell 3 has an s orbital, three p orbitals and five d orbitals. How many orbitals is that?'
			],
			revealBody: [
				'$1 + 3 + 5 = 9$ orbitals. Each holds up to 2 electrons, so shell 3 can hold <b>18 electrons</b>, not 8.'
			],
			callout: {
				kind: 'warn',
				text: '“2, 8, 8” is not the whole story. The third shell can hold 18. It stops at 8 for the first 20 elements only because the 4s orbital fills before 3d, as a later lesson shows.'
			},
			changes: [
				'− d orbitals',
				'+ table of orbitals by shell',
				'~ (after you answer) shell 3 fills in'
			],
			metrics: counting(false).metrics,
			predict: {
				question: 'How many orbitals does shell 3 have?',
				choices: [
					{
						text: '8: the third shell holds 8',
						hint: '8 is a number of electrons in the 2, 8, 8 pattern, not of orbitals. Count them: one s, three p, five d.'
					},
					{ text: '9', correct: true },
					{
						text: '3: one of each shape',
						hint: 'There are three shapes, but three p orbitals and five d orbitals.'
					},
					{ text: '6', hint: 'Add all of them: 1 s + 3 p + 5 d.' }
				]
			},
			scene: counting(false).scene,
			live: ({ revealed }) => counting(revealed === true)
		},
		{
			short: 'n² orbitals',
			chapter: 'prove',
			title: 'Why shell $n$ has $n^2$ orbitals',
			body: [
				'Each new shell adds one new shape, and each shape has two more orbitals than the one before: 1, 3, 5, 7. Stack them as L-shaped bands and they always make a square. So shell $n$ has <b>$n^2$ orbitals</b>.',
				'Each orbital holds up to 2 electrons, so shell $n$ holds up to <b>$2n^2$ electrons</b>: 2, 8, 18, 32.'
			],
			callout: {
				kind: 'tip',
				text: 'The odd numbers always add up to a square: $1 + 3 = 4$, $1 + 3 + 5 = 9$, $1 + 3 + 5 + 7 = 16$.'
			},
			changes: [
				'− orbital table',
				'+ square of L-shaped bands',
				'+ table: orbitals and electrons per shell'
			],
			metrics: { orb: 's, p, d, f', n: '1 to 4', count: 'n²', cap: '2n²' },
			scene: { entities: square() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An electron has no path, but snapshots of it build a cloud of likely places.</li><li>An <b>orbital</b> is the region where an electron is found 90% of the time. Each holds up to 2 electrons.</li><li><b>s</b> orbitals are spheres, bigger for higher $n$; there are three <b>p</b> dumbbells (from $n = 2$) and five <b>d</b> orbitals (from $n = 3$).</li><li>Shell $n$ has <b>$n^2$ orbitals</b> and holds up to <b>$2n^2$ electrons</b>: 2, 8, 18, 32.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: every electron in an atom has its own four-part address, its quantum numbers, and no two electrons share one.'
			},
			changes: ['− grid and table', '+ the three shapes', '+ rules'],
			metrics: { orb: 's, p, d', n: '—', count: 'n²', cap: '2n²' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many orbitals does shell 4 have?',
			answer: 16,
			unit: 'orbitals',
			explain: 'Shell $n$ has $n^2$ orbitals: $4^2 = 16$ (one s, three p, five d and seven f).'
		},
		{
			kind: 'choice',
			question: 'Which type of orbital does shell 2 NOT have?',
			choices: [{ text: 's' }, { text: 'd', correct: true }, { text: 'p' }],
			explain: 'p orbitals start at $n = 2$, but d orbitals only start at $n = 3$.'
		},
		{
			kind: 'choice',
			question: 'Which statement about an orbital is true?',
			choices: [
				{ text: 'It is the exact circular path an electron follows' },
				{ text: 'It can hold any number of electrons' },
				{
					text: 'It is the region where an electron is found 90% of the time, and holds up to 2',
					correct: true
				}
			],
			explain:
				'An electron has no exact path; an orbital is its cloud of likely places, with room for 2 electrons.'
		}
	]
};

export default lesson;
