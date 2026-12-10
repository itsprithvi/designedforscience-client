import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: quantum entanglement.
 * No physics kit: planets, filters and the source are `circle`s (a filter's
 * pass direction is a `segment` across it), photons and results are
 * `counter`s (filled = passed, faint = blocked), gloves are `counter`s with
 * L/R text, the satellite is `rect`s, the mismatch graph is `axes` + `plot`.
 *
 * Physics: polarisation-entangled pair (|HH⟩ + |VV⟩)/√2. Filters at angle
 * θ apart: P(mismatch) = sin²θ; each side alone passes 50% whatever the
 * other does. sin²15° = 6.7%, sin²30° = 25%, sin²45° = 50%, sin²60° = 75%,
 * sin²75° = 93.3%. Herbert's version of Bell: with pre-set (local)
 * instructions and perfect agreement at 0°, mismatch(−30°, +30°) ≤
 * mismatch(−30°, 0°) + mismatch(0°, +30°) = 50%; quantum gives 75%.
 * Earth–Mars light time: about 3 to 22 minutes. Micius: entangled pairs to
 * stations about 1200 km apart (2017); entanglement-based key sharing over
 * 1120 km (2020). Nobel Prize 2022: Aspect, Clauser, Zeilinger.
 */

type Entities = Record<string, Entity>;

function tag(id: string, x: number, y: number, w: number, label = 'common idea'): Entities {
	return {
		[id]: rect(x, y, w, 30, { tone: 'error', fill: 0.1, dashed: true, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 15, label, { size: 15, tone: 'error' })
	};
}

/** A polarising filter at (x, y): a ring with its pass direction, deg from vertical. */
function filter(
	id: string,
	x: number,
	y: number,
	deg: number,
	tone: Tone = 'ink',
	r = 38
): Entities {
	const a = (deg * Math.PI) / 180;
	const dx = Math.sin(a) * (r - 4);
	const dy = Math.cos(a) * (r - 4);
	return {
		[id]: circle(x, y, r, { tone }),
		[`${id}P`]: segment(x - dx, y + dy, x + dx, y - dy, { width: 3, tone })
	};
}

/** A row of 10 results: 1 = passed (filled), 0 = blocked (faint). */
function row(id: string, x: number, y: number, bits: number[], tone: Tone): Entities {
	const out: Entities = {};
	bits.forEach((b, i) => {
		out[`${id}${i}`] = counter(x + i * 26, y, {
			r: 9,
			tone: b ? tone : 'muted',
			alpha: b ? 1 : 0.3
		});
	});
	return out;
}

const RUN = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1];

// ── Step 1: Earth and Mars ──────────────────────────────────────────────────
function earthMars(): Entities {
	return {
		...tag('myth', 40, 28, 150),
		claim: text(470, 43, '“Flip one and the other flips: instant messages!”', { size: 18 }),
		earth: circle(110, 230, 60, { tone: 'blue', filled: true }),
		earthL: text(110, 320, 'Earth', { size: 16 }),
		mars: circle(690, 230, 45, { tone: 'error', filled: true }),
		marsL: text(690, 320, 'Mars', { size: 16 }),
		pA: counter(240, 230, { r: 12, tone: 'accent' }),
		pB: counter(560, 230, { r: 12, tone: 'accent' }),
		link: segment(254, 230, 546, 230, { width: 2, dashed: true, tone: 'accent' }),
		linkL: text(400, 205, 'an entangled pair', { size: 16, tone: 'accent' }),
		light: text(400, 270, 'light takes 3 to 22 minutes', { size: 15, tone: 'muted' }),
		q: text(400, 390, 'Can entanglement beat light with a message?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: two random lists that match ─────────────────────────────────────
function lists(): Entities {
	return {
		src: circle(400, 150, 22, { tone: 'accent', filled: true }),
		srcL: text(400, 100, 'source of pairs', { size: 15, tone: 'accent' }),
		bA: segment(376, 150, 220, 150, { width: 2.5, arrow: 'end', tone: 'accent' }),
		bB: segment(424, 150, 580, 150, { width: 2.5, arrow: 'end', tone: 'accent' }),
		...filter('fA', 175, 150, 0, 'blue'),
		...filter('fB', 625, 150, 0, 'teal'),
		fAL: text(175, 207, 'Alice', { size: 16, tone: 'blue' }),
		fBL: text(625, 207, 'Bob', { size: 16, tone: 'teal' }),
		...row('rA', 60, 250, RUN, 'blue'),
		...row('rB', 506, 250, RUN, 'teal'),
		rAL: text(177, 285, 'looks random: 50% pass', { size: 15, tone: 'blue' }),
		rBL: text(623, 285, 'looks random: 50% pass', { size: 15, tone: 'teal' }),
		key: text(400, 250, 'filled = passed', { size: 14, tone: 'muted' }),
		cmp: text(400, 345, 'Compare the lists later: they match, every time.', {
			size: 18,
			tone: 'result'
		}),
		cmp2: text(400, 385, 'Correlated, yet each side alone is pure chance.', { size: 17 })
	};
}

// ── Step 3: gloves ──────────────────────────────────────────────────────────
function gloves(): Entities {
	return {
		boxA: rect(80, 120, 160, 120, { width: 3, tone: 'accent', fill: 0.08 }),
		boxB: rect(560, 120, 160, 120, { width: 3, tone: 'accent', fill: 0.08 }),
		gA: counter(160, 180, { r: 26, tone: 'blue', text: 'L' }),
		gB: counter(640, 180, { r: 26, tone: 'teal', text: 'R' }),
		trip: segment(250, 180, 550, 180, { width: 2, dashed: true, tone: 'muted', arrow: 'both' }),
		tripL: text(400, 155, 'sent far apart', { size: 15, tone: 'muted' }),
		open: text(160, 265, 'open: left glove', { size: 15, tone: 'blue' }),
		know: text(640, 265, 'so this is the right', { size: 15, tone: 'teal' }),
		s1: text(400, 330, 'Nothing travelled: the answer was packed in from the start.', { size: 17 }),
		s2: text(400, 375, 'Could photons carry pre-set instructions like this?', {
			size: 18,
			tone: 'unknown'
		})
	};
}

// ── Step 4: turn Bob's filter (slider) ──────────────────────────────────────
const G: Frame = { x: 440, y: 80, w: 320, h: 250, xmin: 0, xmax: 90, ymin: 0, ymax: 100 };
const mis = (deg: number) => 100 * Math.sin((deg * Math.PI) / 180) ** 2;

function turn(raw: number) {
	const th = Math.min(90, Math.max(0, Math.round(raw / 15) * 15));
	const m = mis(th);
	const r = Math.round(m * 10) / 10;
	const pct = `${Number.isInteger(r) ? r.toFixed(0) : r.toFixed(1)}%`;
	return {
		scene: {
			entities: {
				...filter('fA', 110, 150, 0, 'blue', 48),
				...filter('fB', 290, 150, th, 'teal', 48),
				fAL: text(110, 225, 'Alice: 0°', { size: 16, tone: 'blue' }),
				fBL: text(290, 225, `Bob: ${th}°`, { size: 16, tone: 'teal' }),
				rd1: text(200, 290, 'results disagree', { size: 16 }),
				rd2: text(200, 330, pct, { size: 30, tone: 'error' }),
				rd3: text(200, 375, 'of the time', { size: 16 }),
				ax: axes(G, {
					xstep: 15,
					ystep: 25,
					xlabel: 'angle between filters (°)',
					ylabel: 'disagree (%)'
				}),
				curve: plot(G, sample(G, mis, 90), { tone: 'error', width: 2.5 }),
				now: point(G, th, m, { tone: 'error', guides: true })
			}
		},
		metrics: { angle: `${th}°`, mismatch: pct }
	};
}

// ── Step 5: Bell's test ─────────────────────────────────────────────────────
function bell(): Entities {
	return {
		...filter('fL', 90, 120, -30, 'blue', 34),
		...filter('fM', 200, 120, 0, 'ink', 34),
		...filter('fR', 310, 120, 30, 'teal', 34),
		fLL: text(90, 175, '−30°', { size: 15, tone: 'blue' }),
		fML: text(200, 175, '0°', { size: 15 }),
		fRL: text(310, 175, '+30°', { size: 15, tone: 'teal' }),
		j1: text(145, 120, '25%', { size: 15, tone: 'error' }),
		j2: text(255, 120, '25%', { size: 15, tone: 'error' }),
		bound: rect(60, 280, 120, 100, { tone: 'muted', fill: 0.35, width: 2 }),
		boundV: text(120, 263, '≤ 50%', { size: 16, tone: 'muted' }),
		boundL: text(120, 405, 'pre-set rules', { size: 15, tone: 'muted' }),
		qm: rect(220, 230, 120, 150, { tone: 'error', fill: 0.5, width: 2 }),
		qmV: text(280, 213, '75%', { size: 16, tone: 'error' }),
		qmL: text(280, 405, 'quantum & experiment', { size: 15, tone: 'error' }),
		base: segment(40, 380, 360, 380, { width: 2 }),
		work: panel(
			390,
			60,
			385,
			[
				'Alice $-30°$, Bob $0°$: 25% disagree',
				'Alice $0°$, Bob $+30°$: 25% disagree',
				'pre-set rules: $-30°$ vs $+30°$ disagree',
				'at most $25\\% + 25\\% = 50\\%$ of the time',
				'nature: $\\sin^2 60° = 75\\%$'
			],
			{ title: 'Bell’s idea (simplified)', size: 16, lineH: 46, highlight: 4 }
		)
	};
}

// ── Step 6: Bob alone (toggle) ──────────────────────────────────────────────
const BOB: Record<string, number[]> = {
	'0': [1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
	'30': [1, 0, 1, 1, 0, 0, 1, 0, 1, 0],
	'60': [0, 1, 0, 1, 1, 0, 0, 1, 1, 0]
};

function bobAlone(setting: string) {
	const s = setting in BOB ? setting : '0';
	return {
		scene: {
			entities: {
				...filter('fA', 120, 140, Number(s), 'blue', 44),
				fAL: text(120, 210, `Alice turns hers to ${s}°`, { size: 16, tone: 'blue' }),
				...filter('fB', 600, 140, 0, 'teal', 44),
				fBL: text(600, 210, 'Bob keeps his at 0°', { size: 16, tone: 'teal' }),
				...row('rB', 483, 260, BOB[s]!, 'teal'),
				bar: rect(483, 300, 120, 26, { tone: 'teal', fill: 0.55, width: 2 }),
				barE: rect(483, 300, 240, 26, { tone: 'teal', fill: 0, width: 2 }),
				barL: text(603, 350, 'Bob passes: 50%', { size: 17, tone: 'teal' }),
				same: text(240, 290, 'Bob’s own results:', { size: 17 }),
				same2: text(240, 325, 'random, 50% pass,', { size: 17 }),
				same3: text(240, 360, 'whatever Alice does', { size: 17, tone: 'result' }),
				end: text(400, 410, 'The pattern only shows when they compare lists.', { size: 17 })
			}
		},
		metrics: { angle: `${s}°`, mismatch: 'Bob: 50% pass' }
	};
}

// ── Step 7: quantum key distribution ────────────────────────────────────────
const KEY = [0, 1, 1, 0, 1, 0, 0, 1];

function qkd(): Entities {
	const out: Entities = {
		sat: rect(380, 60, 40, 26, { tone: 'ink', fill: 0.3, width: 2 }),
		satP1: rect(340, 67, 36, 12, { tone: 'blue', fill: 0.4, width: 1.5 }),
		satP2: rect(424, 67, 36, 12, { tone: 'blue', fill: 0.4, width: 1.5 }),
		satL: text(470, 73, 'Micius satellite (2017)', { size: 15, anchor: 'start' }),
		ground: segment(40, 300, 760, 300, { width: 3, tone: 'muted' }),
		stA: rect(110, 270, 60, 30, { tone: 'blue', fill: 0.5, width: 2 }),
		stB: rect(630, 270, 60, 30, { tone: 'teal', fill: 0.5, width: 2 }),
		beamA: segment(385, 90, 150, 262, { width: 2.5, dashed: true, tone: 'accent', arrow: 'end' }),
		beamB: segment(415, 90, 650, 262, { width: 2.5, dashed: true, tone: 'accent', arrow: 'end' }),
		dist: segment(175, 285, 625, 285, { width: 1.5, arrow: 'both', tone: 'muted' }),
		distL: text(400, 268, 'about 1200 km', { size: 15, tone: 'muted' }),
		keyAL: text(140, 330, 'key', { size: 15, tone: 'blue' }),
		keyBL: text(660, 330, 'key', { size: 15, tone: 'teal' }),
		note: text(400, 410, 'An eavesdropper would spoil the correlations, and show up.', { size: 17 })
	};
	KEY.forEach((b, i) => {
		out[`kA${i}`] = text(60 + i * 22, 365, `${b}`, { size: 18, tone: 'blue' });
		out[`kB${i}`] = text(585 + i * 22, 365, `${b}`, { size: 18, tone: 'teal' });
	});
	return out;
}

// ── Step 8: myth vs physics ─────────────────────────────────────────────────
function mythVsPhysics(): Entities {
	return {
		...tag('myth', 40, 40, 150),
		mythP: panel(
			40,
			85,
			340,
			['one particle sends a signal', 'instant messages to Mars', 'just like a pair of gloves'],
			{ title: 'The myths', size: 16, lineH: 44 }
		),
		cross1: segment(60, 141, 360, 141, { width: 2, tone: 'error', alpha: 0.6 }),
		cross2: segment(60, 185, 360, 185, { width: 2, tone: 'error', alpha: 0.6 }),
		cross3: segment(60, 229, 360, 229, { width: 2, tone: 'error', alpha: 0.6 }),
		...tag('real', 420, 40, 190, 'what physics says'),
		realP: panel(
			420,
			85,
			355,
			[
				'stronger-than-gloves correlations',
				'each side alone: random',
				'no usable signal, at any speed',
				'seen only by comparing lists'
			],
			{ title: 'Entanglement', size: 16, lineH: 44, highlight: 2 }
		),
		bottom: text(400, 360, 'Correlation without communication.', { size: 20, tone: 'result' })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		src: circle(110, 230, 22, { tone: 'accent', filled: true }),
		...filter('fA', 60, 140, 0, 'blue', 32),
		...filter('fB', 160, 140, 0, 'teal', 32),
		bA: segment(98, 212, 68, 178, { width: 2.5, arrow: 'end', tone: 'accent' }),
		bB: segment(122, 212, 152, 178, { width: 2.5, arrow: 'end', tone: 'accent' }),
		rules: panel(
			250,
			90,
			525,
			[
				'measurements on the pair are correlated',
				'more strongly than pre-set rules allow (Bell)',
				'each side alone sees random results',
				'so no faster-than-light messages',
				'used for secure keys (QKD)'
			],
			{ title: 'Entanglement', size: 16, lineH: 46, highlight: 2 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['photons', 'wavefunction'],
	lesson: {
		id: 'quantum-entanglement',
		title: 'Entanglement: no faster-than-light phone',
		summary:
			'Entangled particles are linked more tightly than anything in everyday life, but you still can’t use them to text Mars instantly. Here is why.',
		level: 'advanced',
		minutes: 8,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what entanglement actually is', step: 2 },
			{ text: 'See why pre-set instructions can’t explain it (Bell)', step: 5 },
			{ text: 'Explain why no message can be sent with it', step: 6 },
			{ text: 'Spot the “instant messages” myth', step: 8 }
		],
		metrics: [
			{ key: 'angle', label: 'Angle between filters' },
			{ key: 'mismatch', label: 'Results disagree' }
		],
		steps: [
			{
				short: 'Instant messages?',
				chapter: 'problem',
				title: 'Could entanglement send a message to Mars instantly?',
				body: [
					'A radio message to Mars takes between about 3 and 22 minutes, because nothing outruns light.',
					'You may have heard that <b>entangled particles</b> are linked so that changing one instantly changes the other, however far apart. Then keep one on Earth, send one to Mars, and you have an instant phone. Right?'
				],
				changes: ['+ the common idea', '+ Earth, Mars and an entangled pair'],
				metrics: { angle: '?', mismatch: '?' },
				scene: { entities: earthMars() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Matching results, random on each side',
				body: [
					'A source sends out pairs of light particles (photons). Alice and Bob each pass theirs through a polarising filter; each photon either passes or is blocked.',
					'<b>Entangled pairs give results that are correlated more strongly than any pre-set instructions could explain, yet each side on its own sees pure chance.</b> With both filters at the same angle, the lists match exactly.'
				],
				changes: ['− Earth and Mars', '+ a source, two filters', '+ Alice’s and Bob’s results'],
				metrics: { angle: '0°', mismatch: '0%' },
				scene: { entities: lists() }
			},
			{
				short: 'Just gloves?',
				chapter: 'explore',
				title: 'Isn’t that just a pair of gloves?',
				body: [
					'Put one glove of a pair in each of two boxes and send them far apart. Open yours, find a left glove, and you know at once the other is a right. Nothing travelled; the answer was fixed all along.',
					'Einstein suspected entanglement was like this: each photon carries hidden <b>pre-set instructions</b>. Matching at equal angles fits that idea. The test comes when the filters are turned.'
				],
				changes: ['− the filters', '+ two boxes of gloves'],
				metrics: { angle: '0°', mismatch: '0%' },
				scene: { entities: gloves() }
			},
			{
				short: 'Turn a filter',
				chapter: 'explore',
				title: 'Turn Bob’s filter',
				body: [
					'Drag the slider to turn Bob’s filter away from Alice’s. Their results now sometimes disagree.',
					'Quantum physics predicts the share that disagree is $\\sin^2\\theta$, where $\\theta$ is the angle between the filters: <b>25% at 30°, 75% at 60°</b>, 100% at 90°. Experiments agree.'
				],
				changes: ['− the gloves', '+ two filters', '+ the disagree graph', '+ angle slider'],
				metrics: turn(30).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 't',
							label: 'Angle between filters',
							min: 0,
							max: 90,
							step: 15,
							value: 30,
							snaps: [0, 15, 30, 45, 60, 75, 90]
						}
					]
				},
				scene: turn(30).scene,
				live: (vars) => turn(Number(vars.t) || 0)
			},
			{
				short: 'Bell’s test',
				chapter: 'derive',
				title: 'Pre-set instructions can’t keep up',
				body: [
					'Suppose each pair carried pre-set answers for every angle, the same for both photons (they always agree at equal angles). The answers at −30° and 0° differ for 25% of pairs; those at 0° and +30° for another 25%. So the −30° and +30° answers can differ for <b>at most 50%</b>.',
					'Nature gives 75%. Experiments since the 1970s, and loophole-free ones in 2015, see the quantum value. The 2022 Nobel Prize in Physics honoured this work.'
				],
				callout: {
					kind: 'insight',
					text: 'This is a simplified version of John Bell’s 1964 argument. It rules out instructions that each particle carries locally; the photons are not like gloves.'
				},
				changes: ['− the slider and graph', '+ three filter angles', '+ the 50% limit and 75%'],
				metrics: { angle: '60°', mismatch: '75% (not ≤ 50%)' },
				scene: { entities: bell() }
			},
			{
				short: 'Bob alone',
				chapter: 'explore',
				title: 'Bob can’t tell what Alice did',
				body: [
					'Switch Alice’s filter between 0°, 30° and 60°. Bob keeps his at 0°. Whatever Alice chooses, Bob’s own results stay random, passing half the time.',
					'The link only appears when the two lists are put side by side, and sending a list takes an ordinary signal, no faster than light. So <b>no message can be sent with entanglement alone</b>.'
				],
				changes: ['− the Bell working', '+ Bob’s results', '+ Alice’s setting toggle'],
				metrics: bobAlone('0').metrics,
				interact: {
					kind: 'toggle',
					key: 'a',
					label: 'Alice’s filter',
					value: '0',
					options: [
						{ value: '0', label: '0°' },
						{ value: '30', label: '30°' },
						{ value: '60', label: '60°' }
					]
				},
				scene: bobAlone('0').scene,
				live: (vars) => bobAlone(String(vars.a))
			},
			{
				short: 'Where you meet it',
				chapter: 'insight',
				title: 'Secret keys from entangled light',
				body: [
					'In 2017 the Chinese satellite <b>Micius</b> sent entangled photon pairs to two ground stations about 1200 km apart. In 2020 the same satellite shared a secret key between stations 1120 km apart.',
					'Both sides turn their matching random results into the same key. An eavesdropper who measures the photons spoils the correlations, so a quick check shows the key was tampered with. This is <b>quantum key distribution</b>.'
				],
				changes: ['− the filters', '+ a satellite and two stations', '+ a shared key'],
				metrics: { angle: '—', mismatch: '—' },
				scene: { entities: qkd() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Correlation, not communication',
				body: [
					'Nothing Alice does to her photon changes what Bob sees on his own. Entanglement cannot carry a message faster than light, or at all, without an ordinary signal alongside.',
					'It is also not “just gloves”: Bell tests rule out pre-set local instructions. How best to describe what connects the pair is still argued over by different interpretations, but all agree no usable signal is sent.'
				],
				callout: {
					kind: 'warn',
					text: 'The myth is “measure one and you instantly control the other, so you can signal”. You can’t choose your own result, so you can’t write a message into it. The correlation shows up only afterwards, when the lists are compared.'
				},
				changes: ['− the satellite', '+ the myths', '+ what physics says'],
				metrics: { angle: '—', mismatch: '—' },
				scene: { entities: mythVsPhysics() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Measurements on entangled pairs are correlated: at equal filter angles they match exactly.</li><li>The correlations are stronger than any pre-set local instructions could give (Bell): 75% where such rules allow at most 50%.</li><li>Each side alone sees random results, so no message can be sent faster than light.</li><li>Real use: quantum key distribution, where eavesdroppers give themselves away.</li></ul>'
				],
				changes: ['− the myths', '+ the rules'],
				metrics: { angle: '—', mismatch: '—' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Alice on Earth and Bob on Mars share entangled photons. Can Alice send Bob an instant message by choosing how she measures hers?',
				choices: [
					{ text: 'Yes, the message arrives instantly.' },
					{ text: 'Yes, but only “yes” or “no” messages.' },
					{
						text: 'No: Bob’s results on their own look random whatever Alice does.',
						correct: true
					},
					{ text: 'No, because photons can’t reach Mars.' }
				],
				explain:
					'The correlation only shows when the two lists are compared, which needs an ordinary signal no faster than light.'
			},
			{
				kind: 'choice',
				question: 'What did Bell-type experiments show about entangled particles?',
				choices: [
					{
						text: 'Their correlations are stronger than any pre-set instructions carried by each particle could produce.',
						correct: true
					},
					{ text: 'They send signals to each other faster than light.' },
					{ text: 'They behave exactly like a pair of gloves.' }
				],
				explain:
					'Pre-set local rules cap the disagreement at 50% in the 60° test; experiments find 75%, as quantum physics predicts.'
			},
			{
				kind: 'choice',
				question:
					'With both filters at the same angle, entangled photons always agree. With the filters 60° apart, how often do the results disagree?',
				choices: [{ text: '0%' }, { text: '25%' }, { text: '50%' }, { text: '75%', correct: true }],
				explain:
					'The share that disagree is $\\sin^2 60° = 0.75$, more than pre-set instructions allow.'
			}
		]
	}
};

export default study;
