import type { Entity } from '@dfs/engine';
import { atom } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/04-history-of-the-atom.md
 * The models are circles and counters; the alpha path in step 5 is worked
 * out step by step (velocity Verlet, push k/r² from the nucleus, k chosen so
 * a head-on alpha stops 40 units away) and resampled to 80 points so it
 * tweens as the slider moves. Its turn matches tan(θ/2) = 40 / (2b):
 * aim 0 → 180°, 10 → 127°, 20 → 90°, 40 → 53°, 80 → 28°, 150 → 15°.
 * Nucleus ≈ 100,000 × smaller: 150 m ÷ 100,000 = 1.5 mm (a mustard seed).
 */

type Entities = Record<string, Entity>;

const FINAL = 'most 0°, a few over 90°';

// ── Models ─────────────────────────────────────────────────────────────────
const E_SPOTS = [
	[-0.5, -0.45],
	[0.3, -0.62],
	[0.66, -0.1],
	[-0.68, 0.18],
	[0.1, 0.08],
	[-0.22, 0.64],
	[0.5, 0.48],
	[-0.08, -0.3]
];
const PLUS_SPOTS = [
	[-0.2, -0.6],
	[0.55, -0.4],
	[-0.6, -0.15],
	[0.35, 0.2],
	[-0.4, 0.45],
	[0.15, 0.65]
];
/** Thomson's model: a positive ball with electrons dotted through it. */
function pudding(id: string, x: number, y: number, r: number, er: number): Entities {
	const e: Entities = { [`${id}Ball`]: circle(x, y, r, { tone: 'error', filled: true }) };
	if (r >= 80)
		PLUS_SPOTS.forEach(([dx, dy], i) => {
			e[`${id}P${i}`] = text(x + dx! * r, y + dy! * r, '+', { size: 18, tone: 'error' });
		});
	E_SPOTS.slice(0, r >= 80 ? 8 : 5).forEach(([dx, dy], i) => {
		e[`${id}E${i}`] = counter(x + dx! * r, y + dy! * r, { r: er, tone: 'blue' });
	});
	return e;
}
/** Rutherford's atom: a dashed edge, a dot nucleus and electrons far out. */
function rutherford(id: string, x: number, y: number, r: number, dot: number): Entities {
	const e: Entities = {
		[`${id}Edge`]: circle(x, y, r, { tone: 'muted', dashed: true }),
		[`${id}Nuc`]: counter(x, y, { r: dot, tone: 'error' })
	};
	[20, 80, 140, 200, 260, 320].forEach((a, i) => {
		const t = (a * Math.PI) / 180;
		const f = i % 2 ? 0.8 : 0.62;
		e[`${id}E${i}`] = counter(x + f * r * Math.cos(t), y - f * r * Math.sin(t), {
			r: dot,
			tone: 'blue'
		});
	});
	return e;
}
/** Chadwick's nucleus: protons and neutrons packed together. */
function nucleus(id: string, x: number, y: number): Entities {
	const e: Entities = {};
	const spots = [
		[-12, -20],
		[12, -20],
		[-24, 0],
		[0, 0],
		[24, 0],
		[-12, 20],
		[12, 20],
		[0, 40]
	];
	spots.slice(0, 7).forEach(([dx, dy], i) => {
		e[`${id}${i}`] = counter(x + dx!, y + dy! - 0, { r: 12, tone: i % 2 ? 'muted' : 'error' });
	});
	return e;
}

const TL = [
	{ x: 90, year: '1803', name: 'Dalton', word: 'solid ball' },
	{ x: 245, year: '1904', name: 'Thomson', word: 'plum pudding' },
	{ x: 400, year: '1911', name: 'Rutherford', word: 'nucleus' },
	{ x: 555, year: '1913', name: 'Bohr', word: 'shells' },
	{ x: 710, year: '1932', name: 'Chadwick', word: 'neutrons' }
];
function timeline(y: number, words: boolean): Entities {
	const e: Entities = {
		...{ dalton: circle(TL[0]!.x, y, 45, { tone: 'blue', filled: true }) },
		...pudding('th', TL[1]!.x, y, 50, 7),
		...rutherford('ru', TL[2]!.x, y, 55, 5),
		bohr: atom(TL[3]!.x, y, [2, 8], { r0: 24, gap: 20, nucleusR: 8 }),
		...nucleus('ch', TL[4]!.x, y)
	};
	TL.forEach((t, i) => {
		e[`ty${i}`] = text(t.x, y + 90, t.year, { size: 18 });
		e[`tn${i}`] = text(t.x, y + 116, t.name, { size: 16, bold: false });
		if (words) e[`tw${i}`] = text(t.x, y + 140, t.word, { size: 14, tone: 'muted' });
	});
	return e;
}

// ── Step 4: the gold foil ──────────────────────────────────────────────────
const TRACK_Y = [140, 170, 200, 230, 260, 290, 320];
function foil(revealed: boolean) {
	const e: Entities = {
		src: rect(30, 130, 60, 200, { tone: 'accent', fill: 0.3 }),
		srcL: text(60, 105, 'alpha particles', { size: 16, anchor: 'start' }),
		foil: rect(395, 110, 10, 240, { tone: 'accent', fill: 0.8 }),
		foilL: text(400, 385, 'gold foil', { size: 18 })
	};
	TRACK_Y.forEach((y, i) => {
		e[`in${i}`] = segment(95, y, 392, y, { tone: 'muted', width: 2 });
	});
	if (revealed) {
		TRACK_Y.forEach((y, i) => {
			if (i === 3)
				e[`out${i}`] = segment(392, y, 130, 200, { arrow: 'end', tone: 'error', width: 3 });
			else if (i === 5) e[`out${i}`] = segment(408, y, 740, 400, { arrow: 'end', tone: 'accent' });
			else e[`out${i}`] = segment(408, y, 740, y, { arrow: 'end', tone: 'muted', width: 2 });
		});
		e.back = text(560, 60, 'about 1 in 8,000 bounces back', { size: 18, tone: 'error' });
	} else e.q = text(600, 230, '?', { size: 64, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: { model: 'Thomson', year: 1909, defl: revealed ? FINAL : '?' }
	};
}

// ── Step 5: aim an alpha ───────────────────────────────────────────────────
const NX = 420;
const NY = 225;
const D0 = 40; // closest approach head-on, scene units
/** The alpha's path for aim b: 80 points, from x = 40 until it leaves the stage. */
function alphaPath(b: number): number[] {
	const k = D0 / 2; // speed 1, mass 1: ½v² = k/D0
	let x = 40;
	let y = NY - b;
	let vx = 1;
	let vy = 0;
	const dt = 0.5;
	const acc = (px: number, py: number) => {
		const dx = px - NX;
		const dy = py - NY;
		const r = Math.max(Math.hypot(dx, dy), 1);
		return [(k * dx) / r ** 3, (k * dy) / r ** 3] as const;
	};
	let [ax, ay] = acc(x, y);
	const pts: [number, number][] = [[x, y]];
	for (let s = 0; s < 6000; s++) {
		x += vx * dt + 0.5 * ax * dt * dt;
		y += vy * dt + 0.5 * ay * dt * dt;
		const [nx, ny] = acc(x, y);
		vx += 0.5 * (ax + nx) * dt;
		vy += 0.5 * (ay + ny) * dt;
		ax = nx;
		ay = ny;
		if (x < 30 || x > 770 || y < 30 || y > 420) break;
		pts.push([x, y]);
	}
	const out: number[] = [];
	const N = 80;
	for (let i = 0; i < N; i++) {
		const p = pts[Math.round((i * (pts.length - 1)) / (N - 1))]!;
		out.push(Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10);
	}
	return out;
}
function aim(b: number) {
	const p = alphaPath(b);
	const n = p.length;
	const turn = b === 0 ? 180 : Math.round((2 * Math.atan(D0 / (2 * b)) * 180) / Math.PI);
	return {
		scene: {
			entities: {
				axis: segment(40, NY, 780, NY, { tone: 'muted', dashed: true, width: 1.5 }),
				nuc: counter(NX, NY, { r: 10, tone: 'error' }),
				nucL: text(NX, NY + 38, 'gold nucleus (+)', { size: 16, tone: 'error' }),
				path: polygon(p, { open: true, tone: 'accent', width: 3 }),
				tip: segment(p[n - 8]!, p[n - 7]!, p[n - 2]!, p[n - 1]!, {
					arrow: 'end',
					tone: 'accent',
					width: 3
				}),
				turn: text(150, 400, `turned by ${turn}°`, { size: 20, tone: 'accent' })
			}
		},
		metrics: { model: 'Rutherford', year: 1911, defl: `${turn}°` }
	};
}

const lesson: LessonInput = {
	id: 'history-of-the-atom',
	title: 'From Dalton’s balls to Rutherford’s nucleus',
	summary:
		'Nobody can see inside an atom, yet a century ago scientists worked out what is in there by firing tiny particles at gold foil. Follow the evidence from solid balls to a tiny nucleus.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['atoms'],
	metrics: [
		{ key: 'model', label: 'Model' },
		{ key: 'year', label: 'Year' },
		{ key: 'defl', label: 'Turned by' }
	],
	goals: [
		{ text: 'Describe Dalton’s and Thomson’s models and the evidence behind them', step: 3 },
		{ text: 'Explain what the gold-foil experiment showed', step: 4 },
		{ text: 'Explain why the bounces mean a tiny, heavy, positive nucleus', step: 6 },
		{ text: 'Put the models in order: Dalton, Thomson, Rutherford, Bohr, Chadwick', step: 7 }
	],
	steps: [
		{
			short: 'A box you can’t open',
			chapter: 'problem',
			title: 'How do you see inside something too small to see?',
			body: [
				'An atom is about 0.3 nm across, far too small to see, even with the best light microscope. Yet by 1911 scientists knew it had a tiny centre with even tinier particles around it.',
				'<b>How can you find out what is inside something you can’t see or open?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'One way: throw things at it and watch how they bounce. If some come straight back, something hard is hidden inside.'
			},
			changes: ['+ a closed box with a question mark', '+ things thrown at it'],
			metrics: { model: '?', year: '?', defl: '?' },
			scene: {
				entities: {
					box: rect(250, 110, 300, 200, { tone: 'muted', fill: 0.35 }),
					q: text(400, 210, '?', { size: 72, tone: 'unknown' }),
					t0: segment(60, 150, 235, 150, { arrow: 'end', tone: 'muted' }),
					t1: segment(60, 210, 235, 210, { arrow: 'end', tone: 'muted' }),
					t2: segment(60, 270, 235, 270, { arrow: 'end', tone: 'muted' }),
					back: segment(235, 225, 80, 330, { arrow: 'end', tone: 'accent' }),
					cap: text(400, 380, 'an atom: 0.3 nm, far too small to see', { size: 20 })
				}
			}
		},
		{
			short: 'Dalton’s atoms',
			chapter: 'insight',
			title: 'Dalton: atoms are solid balls',
			body: [
				'In 1803 John Dalton, a school teacher in England, brought back the old idea of atoms with real evidence. Elements always join in fixed ratios by mass: water always has 8 g of oxygen for every 1 g of hydrogen. That makes sense if each element is made of its own kind of atom, and compounds are atoms joined in fixed numbers.',
				'Dalton pictured atoms as <b>tiny solid balls</b> that can’t be split.'
			],
			callout: {
				kind: 'concept',
				text: 'Dalton’s ideas explain why every compound has a fixed formula, as you saw with $\\ce{H2O}$. His “can’t be split” turned out to need changing.'
			},
			changes: ['− the box', '+ Dalton’s solid ball', '+ Dalton’s ideas'],
			metrics: { model: 'Dalton', year: 1803, defl: '?' },
			scene: {
				entities: {
					dalton: circle(210, 200, 90, { tone: 'blue', filled: true }),
					daltonL: text(210, 330, 'Dalton, 1803: a solid ball', { size: 18 }),
					ideas: panel(
						400,
						80,
						370,
						[
							'Everything is made of atoms',
							'Atoms can’t be split',
							'Each element: its own kind of atom',
							'Compounds: atoms in fixed numbers'
						],
						{ title: 'Dalton’s ideas', size: 17 }
					)
				}
			}
		},
		{
			short: 'Thomson’s electrons',
			chapter: 'insight',
			title: 'Thomson: electrons inside a positive ball',
			body: [
				'In 1897 J. J. Thomson found that atoms give out tiny particles with a <b>negative</b> charge, about 1,800 times lighter than a hydrogen atom. He had found the <b>electron</b>, so atoms can be split after all.',
				'An atom has no overall charge, so Thomson pictured electrons dotted through a ball of positive charge, like seeds in a watermelon. People called it the “plum pudding” model.'
			],
			callout: {
				kind: 'concept',
				text: 'The positive charge of the ball and the negative charges of the electrons balance, so the whole atom is neutral.'
			},
			changes: ['~ Dalton’s ball shrinks to one side', '+ Thomson’s model'],
			metrics: { model: 'Thomson', year: 1904, defl: '?' },
			scene: {
				entities: {
					dalton: circle(110, 200, 45, { tone: 'blue', filled: true }),
					daltonL: text(110, 275, '1803', { size: 16, tone: 'muted' }),
					...pudding('th', 480, 200, 110, 10),
					thL: text(480, 345, 'Thomson, 1904: electrons in a ball', { size: 18 }),
					thL2: text(480, 372, 'of positive charge', { size: 18 })
				}
			}
		},
		{
			short: 'Gold foil',
			chapter: 'predict',
			title: 'What happens when you fire alphas at gold?',
			body: [
				'In 1909 Rutherford’s team fired <b>alpha particles</b>, tiny fast particles with a positive charge, at gold foil only about a thousand atoms thick. If Thomson was right, the positive charge in each gold atom is spread thinly through it. What did they see?'
			],
			revealBody: [
				'<b>Most went straight through, but about 1 in 8,000 bounced back.</b> Rutherford said it was as if you fired a shell at tissue paper and it came back and hit you.',
				'A thin spread of positive charge could never push a fast alpha back. Something small, heavy and positive must be in there.'
			],
			callout: {
				kind: 'tip',
				text: 'The experiment used a weak radioactive source inside a sealed box with the air pumped out. School labs use computer simulations instead.'
			},
			changes: [
				'− the models',
				'+ alpha source, gold foil and tracks',
				'~ (after you answer) the tracks continue'
			],
			metrics: foil(false).metrics,
			predict: {
				question: 'When the alphas hit the foil…',
				choices: [
					{
						text: 'all went straight through',
						hint: 'Most did, but not all: a few were turned through big angles, some almost straight back.'
					},
					{ text: 'most went straight through, but a few bounced back', correct: true },
					{
						text: 'all bounced back',
						hint: 'Then the foil would be a solid wall. In fact almost all went straight through.'
					},
					{
						text: 'they all got stuck in the foil',
						hint: 'Alphas are fast. Most shot straight through, as if the foil were nearly empty.'
					}
				]
			},
			scene: foil(false).scene,
			live: ({ revealed }) => foil(revealed === true)
		},
		{
			short: 'Aim an alpha',
			chapter: 'explore',
			title: 'Aim an alpha at a nucleus',
			body: [
				'Here is one gold nucleus, enlarged a great deal. Drag the slider to aim an alpha particle closer to the nucleus or further from it.',
				'Aimed well off, the alpha hardly turns, and that is what happens to most of them, because the nucleus is a tiny target. Only an alpha aimed almost straight at it is <b>pushed right back</b>, because positive charges repel.'
			],
			callout: {
				kind: 'concept',
				text: 'Like charges push each other apart. The closer the alpha passes the nucleus, the harder the push and the more it turns.'
			},
			changes: ['− source, foil and tracks', '+ one nucleus, enlarged', '+ slider: aim'],
			metrics: aim(80).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'b',
						label: 'Aim (distance from centre line)',
						min: 0,
						max: 150,
						step: 10,
						value: 80
					}
				]
			},
			scene: aim(80).scene,
			live: (v) => aim(Number(v.b))
		},
		{
			short: 'The nucleus',
			chapter: 'derive',
			title: 'Working backwards: a tiny nucleus',
			body: [
				'Rutherford worked backwards from the bounces. Most alphas pass straight through, so an atom is mostly <b>empty space</b>. A few are thrown right back, so all the positive charge and nearly all the mass must be packed into a tiny centre: the <b>nucleus</b>.',
				'The electrons move around the nucleus, far out. The nucleus is about 100,000 times smaller across than the atom: if an atom were the size of a cricket ground, the nucleus would be a mustard seed in the middle.'
			],
			callout: {
				kind: 'warn',
				text: 'An atom is not a solid little ball. It is mostly empty space. Things feel solid because of the electric pushes between the electrons of neighbouring atoms.'
			},
			changes: ['− the alpha path and slider', '+ Rutherford’s atom', '+ the reasoning'],
			metrics: { model: 'Rutherford', year: 1911, defl: FINAL },
			scene: {
				entities: {
					...rutherford('ru', 250, 225, 170, 6),
					nucL: text(250, 252, 'nucleus', { size: 16, tone: 'error' }),
					eL: text(250, 40, 'electrons, far out', { size: 16, tone: 'blue' }),
					why: panel(
						450,
						70,
						320,
						[
							'Most go straight: mostly empty',
							'A few bounce: tiny + centre',
							'Nucleus: nearly all the mass',
							'100,000 times smaller across'
						],
						{ size: 17 }
					),
					seed: text(610, 330, 'cricket ground → mustard seed', { size: 17, tone: 'accent' })
				}
			}
		},
		{
			short: 'Bohr and Chadwick',
			chapter: 'insight',
			title: 'Shells and neutrons complete the picture',
			body: [
				'Two more steps finished the picture. In 1913 Niels Bohr showed that electrons circle the nucleus only at certain distances, in <b>shells</b>. In 1932 James Chadwick found the <b>neutron</b>, a particle with no charge, which sits in the nucleus with the positive particles.',
				'Each new model kept what fitted the evidence and changed what didn’t. A model is the best picture so far, ready to improve when new evidence arrives.'
			],
			callout: {
				kind: 'concept',
				text: 'You will use Bohr’s shells to explain how atoms join and react. A later module refines them again into orbitals.'
			},
			changes: ['− Rutherford’s atom and panel', '+ a timeline of five models'],
			metrics: { model: 'Bohr, Chadwick', year: '1913, 1932', defl: FINAL },
			scene: {
				entities: {
					...timeline(180, true),
					arrow: segment(40, 360, 760, 360, { arrow: 'end', tone: 'muted' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Dalton</b> (1803): elements are made of atoms, which join in fixed numbers to make compounds.</li><li><b>Thomson</b> (1897–1904): atoms contain tiny negative <b>electrons</b>, in a ball of positive charge.</li><li>In the <b>gold-foil experiment</b>, most alphas went straight through and about 1 in 8,000 bounced back.</li><li><b>Rutherford</b> (1911): a tiny, heavy, positive <b>nucleus</b>, with electrons far out; the atom is mostly empty space.</li><li><b>Bohr</b> (1913) put electrons in shells; <b>Chadwick</b> (1932) found the neutron.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: meet the three particles, protons, neutrons and electrons, and see how they make every element different.'
			},
			changes: ['~ timeline moves up', '+ rules'],
			metrics: { model: 'Rutherford', year: 1911, defl: FINAL },
			scene: {
				entities: {
					...timeline(90, false),
					rules: panel(
						150,
						245,
						500,
						[
							'Dalton: atoms are solid balls',
							'Thomson: electrons in a positive ball',
							'Rutherford: a tiny, heavy, positive nucleus',
							'Atoms are mostly empty space'
						],
						{ title: 'Rules', size: 17, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In Thomson’s “plum pudding” model, the atom was…',
			choices: [
				{ text: 'a tiny positive nucleus with electrons far out' },
				{ text: 'electrons dotted through a ball of positive charge', correct: true },
				{ text: 'a solid ball that can’t be split' },
				{ text: 'a nucleus with electrons in shells' }
			],
			explain:
				'Thomson knew atoms held negative electrons but had no overall charge, so he spread positive charge through the whole atom.'
		},
		{
			kind: 'choice',
			question: 'Which result showed that an atom is mostly empty space?',
			choices: [
				{ text: 'Elements join in fixed ratios by mass' },
				{ text: 'Atoms give out tiny negative particles' },
				{ text: 'Most alpha particles went straight through gold foil', correct: true },
				{ text: 'The nucleus contains neutrons' }
			],
			explain:
				'If almost every alpha passes straight through, there is almost nothing in its way: the atom is mostly empty space.'
		},
		{
			kind: 'number',
			question:
				'Water always has 8 g of oxygen for every 1 g of hydrogen. How much oxygen joins with 3 g of hydrogen to make water?',
			answer: 24,
			unit: 'g',
			explain: 'The ratio is fixed, so $3 \\times 8 = 24$ g of oxygen.'
		}
	]
};

export default lesson;
