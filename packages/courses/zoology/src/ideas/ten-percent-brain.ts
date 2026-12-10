import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the "10 % of the brain" myth.
 *
 * Facts:
 * - Adult brain about 1.3–1.4 kg, about 2 % of body mass; uses about 20 % of
 *   the body's energy at rest (oxygen and glucose); roughly 20 W. About 86
 *   billion neurons (Herculano-Houzel 2009).
 * - Functional imaging (PET, fMRI) shows activity in every region over the
 *   course of ordinary tasks and sleep; no permanently silent 90 %.
 * - Damage: a stroke or injury in almost any area causes some loss, and what
 *   is lost depends on where: occipital lobe → part of vision; Broca's area
 *   (left frontal, in most people) → trouble producing speech; motor area →
 *   weakness on the opposite side of the body; cerebellum → unsteady,
 *   poorly coordinated movement; frontal lobe → planning, judgement,
 *   personality changes. Some small strokes cause no noticeable symptoms,
 *   so the text says "almost any".
 * - At any instant only a small share of neurons fire strongly (sparse
 *   coding, also limited by energy); an epileptic seizure is large groups
 *   of neurons firing together abnormally.
 * - Where the myth began is unclear; it is often traced to misquoted early
 *   1900s remarks about unused human potential (e.g. William James). The
 *   film Lucy (2014) used it as its premise.
 * - Hard mental effort raises the brain's total energy use only slightly
 *   (a few per cent).
 * The kit has no brain entity: the side view (front of the head on the LEFT,
 * the left hemisphere) is built from polygons here, like the-brain lesson.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const tag = (x: number, y: number, w: number, s: string): Entities => ({
	tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.12, width: 1.5, dashed: true }),
	tagL: T(x + w / 2, y + 17, s, 15, { tone: 'error' })
});

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}
function dome(cx: number, cy: number, rx: number, up: number, down: number, n = 48): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const s = Math.sin(a);
		out.push(cx + rx * Math.cos(a), cy - (s > 0 ? up : down) * s);
	}
	return out;
}

// Brain centre and scale (local coordinates are for a 200-wide half-width).
const BX = 250;
const BY = 200;
const SC = 0.85;
const P = (x: number, y: number): [number, number] => [BX + x * SC, BY + y * SC];
const pts = (a: number[]) => a.map((v, i) => (i % 2 ? BY + (v - BY) * SC : BX + (v - BX) * SC));

/** Regions: local centre, short job. */
const REGIONS = {
	frontal: { at: [-125, -65], job: 'planning, decisions' },
	motor: { at: [-5, -85], job: 'moving muscles' },
	broca: { at: [-105, -8], job: 'producing speech' },
	parietal: { at: [85, -75], job: 'touch, sense of space' },
	temporal: { at: [35, 40], job: 'hearing, word meaning' },
	occipital: { at: [165, -10], job: 'vision' },
	cerebellum: { at: [150, 95], job: 'balance, coordination' },
	stem: { at: [78, 150], job: 'breathing, heartbeat' }
} as const;
type Region = keyof typeof REGIONS;
const ALL = Object.keys(REGIONS) as Region[];

function brain(): Entities {
	return {
		cerebellum: polygon(pts(oval(BX + 150, BY + 95, 70, 42)), {
			tone: 'given',
			fill: 0.3,
			width: 2
		}),
		stem: polygon(
			pts([
				BX + 52,
				BY + 55,
				BX + 92,
				BY + 55,
				BX + 100,
				BY + 140,
				BX + 92,
				BY + 210,
				BX + 66,
				BY + 210,
				BX + 62,
				BY + 140
			]),
			{ tone: 'given', fill: 0.3, width: 2 }
		),
		cerebrum: polygon(pts(dome(BX, BY, 200, 120, 70)), { tone: 'given', fill: 0.3, width: 2.5 }),
		central: polygon(pts([BX + 20, BY - 120, BX + 5, BY - 60, BX - 20, BY + 5]), {
			open: true,
			tone: 'muted',
			width: 1.6
		}),
		lateral: polygon(pts([BX - 140, BY + 30, BX - 60, BY + 15, BX + 60, BY - 5]), {
			open: true,
			tone: 'muted',
			width: 1.6
		}),
		front: T(BX - 185 * SC, BY + 110 * SC, '← front', 15, { tone: 'muted', bold: false })
	};
}

/**
 * Activity spots. `on`: regions lit now; `off` style: 'dark' (a dim, unlit
 * area), 'ring' (dashed ring: not busy now, busy at other times), 'none'.
 */
function spots(on: Region[], off: 'dark' | 'ring' | 'none', tone: Tone = 'accent'): Entities {
	const e: Entities = {};
	for (const r of ALL) {
		const [x, y] = P(REGIONS[r].at[0], REGIONS[r].at[1]);
		const lit = on.includes(r);
		if (!lit && off === 'none') continue;
		e[`sp_${r}`] = circle(x, y, lit ? 24 : 20, {
			tone: lit ? tone : off === 'dark' ? 'ink' : 'muted',
			filled: lit || off === 'dark',
			dashed: !lit && off === 'ring'
		});
	}
	return e;
}

// ── Step 1: the myth ────────────────────────────────────────────────────────
function myth(): Entities {
	const e: Entities = { ...brain(), ...spots(['frontal'], 'dark') };
	return {
		...e,
		...tag(500, 40, 280, 'common idea: we use 10 %'),
		m1: T(640, 130, 'a small part works,', 16, { bold: false }),
		m2: T(640, 156, 'the rest sits idle', 16, { bold: false }),
		m3: T(640, 200, 'unlock it and you', 16, { bold: false, tone: 'unknown' }),
		m4: T(640, 226, 'become a genius?', 16, { bold: false, tone: 'unknown' })
	};
}

// ── Step 2: all of it, at different times ───────────────────────────────────
function jobs(): Entities {
	const e: Entities = { ...brain(), ...spots(ALL, 'none', 'result') };
	return {
		...e,
		p: panel(
			470,
			40,
			310,
			ALL.map((r) => `${r === 'stem' ? 'brainstem' : r}: ${REGIONS[r].job}`),
			{ title: 'Every part has work', size: 14, lineH: 27 }
		)
	};
}

// ── Step 3: toggle activities ───────────────────────────────────────────────
const ACTIVITY: Record<string, { on: Region[]; say: string[] }> = {
	read: {
		on: ['occipital', 'temporal', 'frontal', 'stem'],
		say: [
			'seeing the letters: vision',
			'meaning of words: temporal',
			'following the story: frontal'
		]
	},
	walk: {
		on: ['motor', 'cerebellum', 'parietal', 'occipital', 'stem'],
		say: ['moving legs: motor area', 'staying balanced: cerebellum', 'feeling the ground: parietal']
	},
	talk: {
		on: ['broca', 'motor', 'temporal', 'frontal', 'stem'],
		say: ['forming words: Broca’s area', 'moving lips, tongue: motor', 'hearing replies: temporal']
	},
	sleep: {
		on: ['stem', 'occipital', 'temporal'],
		say: [
			'breathing, heartbeat: brainstem',
			'dreams: vision areas busy',
			'deep sleep: slow waves everywhere'
		]
	}
};
const ACT_LABEL: Record<string, string> = {
	read: 'Reading',
	walk: 'Walking',
	talk: 'Talking',
	sleep: 'Asleep'
};
function activity(a: string) {
	const act = ACTIVITY[a] ?? ACTIVITY.read!;
	return {
		scene: {
			entities: {
				...brain(),
				...spots(act.on, 'ring'),
				p: panel(500, 40, 280, act.say, {
					title: ACT_LABEL[a] ?? 'Reading',
					size: 14,
					lineH: 30
				}),
				k1: circle(520, 260, 10, { tone: 'accent', filled: true }),
				k1L: T(540, 260, 'busy now (scan signal)', 15, { anchor: 'start', bold: false }),
				k2: circle(520, 295, 10, { tone: 'muted', dashed: true }),
				k2L: T(540, 295, 'busy at other times', 15, { anchor: 'start', bold: false })
			} as Entities
		},
		metrics: { used: 'all regions, at different times' }
	};
}

// ── Step 4: the energy bill ─────────────────────────────────────────────────
function energy(): Entities {
	const PX = 12; // px per percent
	return {
		...brain(),
		...spots([], 'none'),
		h: T(640, 50, 'Share of the whole body', 18),
		m: T(520, 100, 'mass', 16, { anchor: 'start' }),
		mBar: rect(520, 115, 2 * PX, 34, { tone: 'blue', fill: 0.5, width: 1.5 }),
		mL: T(520, 170, 'about 2 % (1.4 kg of 70 kg)', 15, { anchor: 'start', bold: false }),
		en: T(520, 210, 'energy used at rest', 16, { anchor: 'start' }),
		eBar: rect(520, 225, 20 * PX, 34, { tone: 'accent', fill: 0.5, width: 1.5 }),
		eL: T(520, 280, 'about 20 %', 15, { anchor: 'start', bold: false }),
		r: T(640, 340, 'about 10 times its share', 17, { tone: 'result' }),
		r2: T(640, 368, 'roughly 20 watts, day and night', 16, { bold: false })
	};
}

// ── Step 5: damage anywhere costs something ─────────────────────────────────
const DAMAGE: Record<string, { at: Region; loss: string[] }> = {
	occipital: { at: 'occipital', loss: ['part of the field of view', 'goes missing'] },
	broca: { at: 'broca', loss: ['understands speech fairly well,', 'but struggles to produce it'] },
	motor: { at: 'motor', loss: ['weakness on the opposite', 'side of the body'] },
	cerebellum: { at: 'cerebellum', loss: ['unsteady, poorly', 'coordinated movement'] }
};
function damage(d: string) {
	const x = DAMAGE[d] ?? DAMAGE.occipital!;
	return {
		scene: {
			entities: {
				...brain(),
				...spots([x.at], 'none', 'error'),
				p: panel(500, 60, 280, x.loss, { title: 'Damage here: typical loss', size: 15, lineH: 30 }),
				n1: T(640, 230, 'what is lost depends', 15, { bold: false }),
				n2: T(640, 254, 'on where the damage is', 15, { bold: false })
			} as Entities
		},
		metrics: { used: 'every region has a job' }
	};
}

// ── Step 6: sparse firing, seizures ─────────────────────────────────────────
function firing(): Entities {
	const e: Entities = {};
	const sparse = new Set([3, 17, 22, 38, 45, 59]);
	for (let i = 0; i < 64; i++) {
		const r = Math.floor(i / 8);
		const c = i % 8;
		const lx = 70 + c * 34;
		const rx = 470 + c * 34;
		const y = 130 + r * 30;
		e[`a${i}`] = circle(lx, y, 9, {
			tone: sparse.has(i) ? 'accent' : 'muted',
			filled: sparse.has(i)
		});
		e[`b${i}`] = circle(rx, y, 9, {
			tone: i % 9 === 4 ? 'muted' : 'error',
			filled: i % 9 !== 4
		});
	}
	return {
		...e,
		aT: T(189, 80, 'healthy: a few fire, then others', 16, { tone: 'accent' }),
		bT: T(589, 80, 'seizure: huge groups fire together', 16, { tone: 'error' }),
		div: segment(400, 70, 400, 360, { tone: 'muted', width: 1.5, dashed: true }),
		n: T(
			400,
			400,
			'About 86 billion neurons; the pattern, not the share firing, carries the message',
			15,
			{
				bold: false
			}
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...brain(),
		...spots(ALL, 'none', 'result'),
		p: panel(
			470,
			60,
			310,
			[
				'every region works, at times',
				'2 % of mass, 20 % of energy',
				'damage anywhere costs something',
				'few neurons fire at any instant'
			],
			{ title: 'The 10 % myth, corrected', size: 14, lineH: 30 }
		)
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['the-brain', 'brain-in-detail'],
	lesson: {
		id: 'ten-percent-brain',
		title: 'The 10 % brain myth: you use all of it',
		summary:
			'Films say we use only a tenth of our brains, and a pill could unlock the rest. Brain scans, strokes and the brain’s huge energy bill all say otherwise.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'State what brain scans show about which parts are used', step: 3 },
			{ text: 'Use the brain’s energy cost as evidence against the myth', step: 4 },
			{ text: 'Explain how damage to different areas shows every part has a job', step: 5 },
			{ text: 'Explain why only a few neurons fire at any instant', step: 6 }
		],
		metrics: [{ key: 'used', label: 'How much of the brain is used' }],
		steps: [
			{
				short: 'The 10 % claim',
				chapter: 'problem',
				title: 'Do we use only 10 % of our brains?',
				body: [
					'It is one of the most repeated claims about the body: <b>we use only 10 % of our brain</b>, and the other 90 % sits idle, waiting to be unlocked. The film <i>Lucy</i> (2014) built its whole plot on it.',
					'No one is sure where the idea began. It is often traced to misquoted remarks from the early 1900s about people not reaching their full potential.'
				],
				changes: ['+ the brain from the side', '+ one small lit patch', '+ "common idea" tag'],
				metrics: { used: '10 %?' },
				scene: { entities: myth() }
			},
			{
				short: 'All of it',
				chapter: 'insight',
				title: 'Every part has work to do',
				body: [
					'<b>You use virtually all of your brain: different parts are busy at different times, and over a day every region does work.</b>',
					'Each area has jobs. The brainstem keeps you breathing; the cerebellum keeps you balanced; the back of the brain handles vision. None of it is spare.'
				],
				changes: ['~ every region lit', '+ the job of each region'],
				metrics: { used: 'all of it' },
				scene: { entities: jobs() }
			},
			{
				short: 'What lights up',
				chapter: 'explore',
				title: 'Switch between everyday activities',
				body: [
					'Brain scanners such as <b>fMRI</b> and <b>PET</b> show which areas are working harder, by their extra blood flow or sugar use. Switch between reading, walking, talking and sleep.',
					'Each activity lights a different mix. No single task uses every area at full strength, but across a day <b>every region takes its turn</b>, even during sleep. (The spots here are a simplified map.)'
				],
				changes: ['~ only some regions lit', '+ switch: activity'],
				metrics: activity('read').metrics,
				interact: {
					kind: 'toggle',
					key: 'a',
					label: 'Activity',
					value: 'read',
					options: [
						{ value: 'read', label: 'Reading' },
						{ value: 'walk', label: 'Walking' },
						{ value: 'talk', label: 'Talking' },
						{ value: 'sleep', label: 'Asleep' }
					]
				},
				scene: activity('read').scene,
				live: (v) => activity(String(v.a))
			},
			{
				short: 'The energy bill',
				chapter: 'derive',
				title: 'An expensive organ is not left idle',
				body: [
					'An adult brain weighs about 1.4 kg, roughly <b>2 %</b> of body mass. Yet at rest it uses about <b>20 %</b> of the body’s energy, roughly 20 watts, day and night.',
					'It would be very hard to explain why the body keeps such a costly organ if 90 % of it did nothing. And scans find no large area that stays dark.'
				],
				changes: ['− the activity spots', '+ bars: share of mass, share of energy'],
				metrics: { used: 'all of it, at a high energy cost' },
				scene: { entities: energy() }
			},
			{
				short: 'Damage tells',
				chapter: 'explore',
				title: 'Damage almost anywhere costs something',
				body: [
					'If 90 % were spare, most strokes and head injuries would change nothing. Instead, damage to <b>almost any area</b> causes some loss, and doctors can often tell where the damage is from what was lost.',
					'Pick an area to see the typical effect. Real cases vary with the size of the damage and the person. This is how scientists first mapped the brain, long before scanners.'
				],
				changes: ['− the bars', '+ switch: damaged area', '+ the typical loss'],
				metrics: damage('occipital').metrics,
				interact: {
					kind: 'toggle',
					key: 'd',
					label: 'Damaged area',
					value: 'occipital',
					options: [
						{ value: 'occipital', label: 'Back (vision)' },
						{ value: 'broca', label: 'Broca’s area' },
						{ value: 'motor', label: 'Motor area' },
						{ value: 'cerebellum', label: 'Cerebellum' }
					]
				},
				scene: damage('occipital').scene,
				live: (v) => damage(String(v.d))
			},
			{
				short: 'A grain of truth',
				chapter: 'insight',
				title: 'Where you meet it: few neurons fire at once',
				body: [
					'Your brain has about <b>86 billion neurons</b>. At any instant only a small share of them fire strongly; a moment later, others do. Information is carried largely by <b>which</b> neurons fire and when, and keeping most quiet saves energy.',
					'When huge groups fire together out of control, the result is not genius. It is an <b>epileptic seizure</b>.'
				],
				changes: ['− the brain', '+ two groups of neurons: a sparse pattern, a seizure'],
				metrics: { used: 'all of it, a few neurons at a time' },
				scene: { entities: firing() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What the evidence does not say',
				body: [
					'"Only a few neurons fire at a time" is not the same as "90 % is unused": neurons take turns, like piano keys that are never all pressed at once, yet all get played.',
					'Learning does not switch on idle brain. It strengthens and rewires connections in brain you already use.'
				],
				callout: {
					kind: 'warn',
					text: 'There is no hidden 90 % to unlock, and no pill or trick that does it. A second myth: "left-brained" and "right-brained" people. Some tasks lean more on one side, but scans find no people who mainly use one half.'
				},
				changes: ['− the neurons', '+ the whole brain, every region lit'],
				metrics: { used: 'all of it' },
				scene: {
					entities: {
						...brain(),
						...spots(ALL, 'none', 'result'),
						...tag(500, 40, 280, 'myth: 90 % idle — false')
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>You use all of your brain: different regions at different times, and every region over a day.</li><li>The brain is about 2 % of body mass but uses about 20 % of resting energy.</li><li>Damage to almost any area causes some loss, which depends on where it is.</li><li>At any instant only some neurons fire; the pattern carries the message, and all at once is a seizure.</li></ul>'
				],
				changes: ['− the tag', '+ the rules'],
				metrics: { used: 'all of it' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'An advert claims a supplement "unlocks the unused 90 % of your brain". What does the evidence say?',
				choices: [
					{ text: 'Scans show 90 % of the brain never becomes active' },
					{ text: 'Only the left half of the brain is ever used' },
					{
						text: 'Scans show activity in every region over a day, and damage almost anywhere causes some loss',
						correct: true
					}
				],
				explain:
					'There is no idle 90 %: every region does work at some point, and losing almost any part has a cost.'
			},
			{
				kind: 'choice',
				question:
					'The brain is about 2 % of an adult’s body mass. Roughly what share of the body’s resting energy does it use?',
				choices: [
					{ text: 'About 2 %' },
					{ text: 'About 20 %', correct: true },
					{ text: 'About 60 %' },
					{ text: 'Almost none: thinking needs no energy' }
				],
				explain:
					'About 20 %: roughly ten times its share by mass, a costly organ that would be strange to keep mostly idle.'
			},
			{
				kind: 'choice',
				question:
					'At any instant only a small share of neurons fire strongly. What does that mean?',
				choices: [
					{
						text: 'The brain codes information in changing patterns; nearly all firing at once would be a seizure',
						correct: true
					},
					{ text: 'Most neurons are useless and could be removed' },
					{ text: 'The brain is asleep most of the time' }
				],
				explain:
					'Which neurons fire carries the message, and different ones take their turn; uncontrolled mass firing is a seizure.'
			}
		]
	}
};

export default idea;
