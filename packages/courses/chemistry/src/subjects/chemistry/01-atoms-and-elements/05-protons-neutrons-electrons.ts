import type { Entity } from '@dfs/engine';
import { atom, element, shellsOf } from '@dfs/kit-chem-2d';
import { balance, circle, counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/05-protons-neutrons-electrons.md
 * Atoms come from the chem kit (`atom` with "Np\nNn" in the nucleus, shells
 * from `shellsOf`). The carbon nuclei are counters packed on a hexagonal
 * pattern, nearest the centre first.
 *
 * Checks (python3): proton/electron 1836. He 2p 2n (4.0); Li 3p 4n, +3 − 3 = 0;
 * C 6p 6n → 7n: still carbon, 13; Na 11p 12n: 23 (kit 23.0), electrons
 * 11/1836 = 0.006 units, nucleus 99.97%; F 9p 10n: 9 e, 19 (kit 19.0).
 */

type Entities = Record<string, Entity>;

const NAME = (z: number) => element(z)!.name.toLowerCase();

// ── Packed nucleus ─────────────────────────────────────────────────────────
const HEX: [number, number][] = (() => {
	const pts: [number, number][] = [];
	for (let q = -3; q <= 3; q++)
		for (let r = -3; r <= 3; r++) pts.push([q + r / 2, (r * Math.sqrt(3)) / 2]);
	return pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || a[1] - b[1] || a[0] - b[0]);
})();
function nucleusOf(id: string, x: number, y: number, p: number, n: number, d = 24): Entities {
	const e: Entities = {};
	const kinds: ('p' | 'n')[] = [];
	let pp = p;
	let nn = n;
	while (pp + nn > 0) {
		if (pp > 0 && (pp >= nn || kinds.length % 2 === 0)) {
			kinds.push('p');
			pp--;
		} else {
			kinds.push('n');
			nn--;
		}
	}
	kinds.forEach((k, i) => {
		const [hx, hy] = HEX[i]!;
		e[`${id}${i}`] = counter(x + hx * d, y + hy * d, {
			r: 12,
			tone: k === 'p' ? 'error' : 'muted'
		});
	});
	return e;
}

// ── Step 4: build an atom ──────────────────────────────────────────────────
function build(p: number, n: number) {
	const el = element(p)!;
	return {
		scene: {
			entities: {
				a: atom(230, 225, shellsOf(p), { nucleus: `${p}p\n${n}n`, nucleusR: 26, r0: 56, gap: 40 }),
				sym: text(600, 110, el.symbol, { size: 64 }),
				name: text(600, 180, NAME(p), { size: 24 }),
				info: panel(
					430,
					240,
					340,
					[
						`protons: ${p} (decides the element)`,
						`electrons: ${p} (same as protons)`,
						`mass ≈ ${p} + ${n} = ${p + n} units`
					],
					{ size: 17 }
				)
			}
		},
		metrics: { p, n, e: p, el: NAME(p) }
	};
}

// ── Step 5: one more neutron ───────────────────────────────────────────────
function carbon(revealed: boolean) {
	return {
		scene: {
			entities: {
				...nucleusOf('c12_', 220, 190, 6, 6),
				c12L: text(220, 290, 'carbon', { size: 20 }),
				c12d: text(220, 320, '6 protons, 6 neutrons', { size: 16, bold: false }),
				...nucleusOf('c13_', 580, 190, 6, 7),
				c13L: revealed
					? text(580, 290, 'still carbon', { size: 20, tone: 'result' })
					: text(580, 290, '?', { size: 24, tone: 'unknown' }),
				c13d: text(580, 320, '6 protons, 7 neutrons', { size: 16, bold: false }),
				...(revealed
					? { c13m: text(580, 350, 'mass 13 units', { size: 16, tone: 'result' }) }
					: {}),
				plus: text(400, 190, '+ 1 neutron', { size: 18, tone: 'muted' }),
				arr: segment(345, 215, 455, 215, { arrow: 'end', tone: 'muted' })
			}
		},
		metrics: { p: 6, n: revealed ? 7 : '?', e: 6, el: revealed ? 'carbon' : '?' }
	};
}

// ── Step 7: fluorine ───────────────────────────────────────────────────────
function fluorine(revealed: boolean) {
	return {
		scene: {
			entities: {
				f: atom(220, 210, revealed ? [2, 7] : [], {
					nucleus: '9p\n10n',
					nucleusR: 24,
					label: 'a fluorine atom'
				}),
				fe: revealed
					? text(220, 380, '9 electrons', { size: 20, tone: 'result' })
					: text(220, 380, '? electrons', { size: 20, tone: 'unknown' }),
				work: panel(
					430,
					100,
					340,
					[
						'protons: 9 → charge +9',
						revealed ? 'electrons: 9 → charge −9' : 'electrons: ? → charge −?',
						'total charge: 0',
						'mass ≈ 9 + 10 = 19 units'
					],
					{ size: 17, highlight: 1 }
				)
			}
		},
		metrics: { p: 9, n: 10, e: revealed ? 9 : '?', el: 'fluorine' }
	};
}

const lesson: LessonInput = {
	id: 'protons-neutrons-electrons',
	title: 'Inside the atom: protons, neutrons, electrons',
	summary:
		'A helium balloon and a gold ring are built from exactly the same three particles. Build atoms yourself and find the one number that makes helium helium and gold gold.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['history-of-the-atom'],
	metrics: [
		{ key: 'p', label: 'Protons' },
		{ key: 'n', label: 'Neutrons' },
		{ key: 'e', label: 'Electrons' },
		{ key: 'el', label: 'Element' }
	],
	goals: [
		{
			text: 'Give the charge, relative mass and place in the atom of a proton, a neutron and an electron',
			step: 2
		},
		{ text: 'Explain why a neutral atom has as many electrons as protons', step: 3 },
		{
			text: 'See that the number of protons decides the element, and neutrons only change the mass',
			step: 5
		},
		{ text: 'Work out an atom’s mass and electrons from its protons and neutrons', step: 7 }
	],
	steps: [
		{
			short: 'Balloon and ring',
			chapter: 'problem',
			title: 'What makes helium different from gold?',
			body: [
				'A helium balloon floats up to the ceiling. A gold ring is heavy, shiny and yellow. Yet both are built from exactly the same three tiny particles.',
				'So <b>what makes helium helium, and gold gold?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the last lesson Rutherford found the nucleus and Chadwick found the neutron. Now meet all three particles properly.'
			},
			changes: ['+ a helium balloon', '+ a gold ring', '+ a question mark'],
			metrics: { p: '?', n: '?', e: '?', el: '?' },
			scene: {
				entities: {
					balloon: circle(170, 170, 60, { tone: 'teal', filled: true }),
					string: segment(170, 230, 170, 320, { width: 1.5, tone: 'muted' }),
					balloonL: text(170, 350, 'helium', { size: 20 }),
					ring: circle(630, 200, 55, { tone: 'accent' }),
					ring2: circle(630, 200, 42, { tone: 'accent' }),
					ringL: text(630, 300, 'gold', { size: 20 }),
					same: text(400, 180, 'the same 3 particles', { size: 20 }),
					q: text(400, 260, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Three particles',
			chapter: 'insight',
			title: 'Protons, neutrons and electrons',
			body: [
				'<b>Protons</b> have a positive charge, +1. <b>Neutrons</b> have no charge. Both sit in the nucleus and have almost the same mass, which we call 1 unit.',
				'<b>Electrons</b> have a negative charge, −1. They move around the nucleus in shells, and each is about <b>1,836 times lighter</b> than a proton.'
			],
			callout: {
				kind: 'concept',
				text: 'These are relative values, compared with a proton. A real proton’s mass is tiny: about $1.67 \\times 10^{-27}$ kg.'
			},
			changes: ['− balloon and ring', '+ a helium atom', '+ table of the three particles'],
			metrics: { p: 2, n: 2, e: 2, el: 'helium' },
			scene: {
				entities: {
					a: atom(190, 210, [2], {
						r0: 90,
						nucleus: '2p\n2n',
						nucleusR: 24,
						label: 'a helium atom'
					}),
					tbl: table(
						380,
						110,
						[
							['particle', 'where', 'charge', 'mass'],
							['proton', 'nucleus', '+1', '1'],
							['neutron', 'nucleus', '0', '1'],
							['electron', 'shells', '−1', '1/1836']
						],
						{ colW: [110, 100, 80, 100], rowH: 50, header: true, size: 17 }
					)
				}
			}
		},
		{
			short: 'Charges balance',
			chapter: 'derive',
			title: 'Why electrons equal protons',
			body: [
				'A whole atom has no overall charge. Each proton’s +1 has to be cancelled by an electron’s −1. So <b>a neutral atom has as many electrons as protons</b>.',
				'Lithium has 3 protons, so it has 3 electrons: $+3 - 3 = 0$. Neutrons carry no charge, so they don’t change the total, however many there are.'
			],
			callout: {
				kind: 'tip',
				text: 'An atom that gains or loses electrons is no longer neutral: it becomes an ion. You will meet ions at the end of this module.'
			},
			changes: ['− helium and table', '+ a lithium atom', '+ charge sum'],
			metrics: { p: 3, n: 4, e: 3, el: 'lithium' },
			scene: {
				entities: {
					a: atom(210, 210, [2, 1], {
						nucleus: '3p\n4n',
						nucleusR: 24,
						r0: 50,
						gap: 40,
						label: 'a lithium atom'
					}),
					sum: panel(
						420,
						90,
						350,
						[
							'protons: $3 \\times (+1) = +3$',
							'neutrons: $4 \\times 0 = 0$',
							'electrons: $3 \\times (-1) = -3$',
							'total: $+3 + 0 - 3 = 0$'
						],
						{ highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Build an atom',
			chapter: 'explore',
			title: 'Build an atom',
			body: [
				'Drag the sliders to build an atom. Every proton you add <b>changes the element</b>: 1 proton is hydrogen, 2 is helium, 6 is carbon, 8 is oxygen. In a neutral atom the electrons follow the protons.',
				'Now change only the neutrons. The atom gets heavier, but it stays the same element. (Not every mix lasts: small real atoms have about as many neutrons as protons.)'
			],
			callout: {
				kind: 'insight',
				text: 'Helium has 2 protons; gold has 79. That number is the whole difference between a floating balloon and a gold ring.'
			},
			changes: [
				'− lithium and charge sum',
				'+ an atom you build',
				'+ sliders: protons and neutrons'
			],
			metrics: build(6, 6).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p', label: 'Protons', min: 1, max: 10, step: 1, value: 6 },
					{ key: 'n', label: 'Neutrons', min: 0, max: 12, step: 1, value: 6 }
				]
			},
			scene: build(6, 6).scene,
			live: (v) => build(Math.round(Number(v.p)), Math.round(Number(v.n)))
		},
		{
			short: 'One more neutron',
			chapter: 'predict',
			title: 'Add a neutron to carbon',
			body: [
				'A carbon atom has 6 protons and 6 neutrons. Add one more neutron to its nucleus. What is it now?'
			],
			revealBody: [
				'<b>Still carbon</b>, one unit heavier. The element is decided by the protons alone: every atom with 6 protons is carbon.',
				'Atoms of one element with different numbers of neutrons have a special name. A later lesson in this module is all about them.'
			],
			callout: {
				kind: 'concept',
				text: 'Add a proton instead, and carbon becomes nitrogen, with 7 protons. To stay neutral it also needs a 7th electron.'
			},
			changes: [
				'− the atom you built',
				'+ two carbon nuclei',
				'~ (after you answer) the new atom is named'
			],
			metrics: carbon(false).metrics,
			predict: {
				question: 'Carbon plus one neutron is…',
				choices: [
					{
						text: 'nitrogen, the next element',
						hint: 'Only a new proton changes the element. A neutron adds mass but no charge.'
					},
					{ text: 'still carbon, a little heavier', correct: true },
					{
						text: 'carbon with a negative charge',
						hint: 'Neutrons have no charge, so the atom’s charge doesn’t change.'
					},
					{
						text: 'no different at all: neutrons weigh nothing',
						hint: 'A neutron has about the same mass as a proton: 1 unit.'
					}
				]
			},
			scene: carbon(false).scene,
			live: ({ revealed }) => carbon(revealed === true)
		},
		{
			short: 'Electrons are light',
			chapter: 'insight',
			title: 'Almost all the mass is in the nucleus',
			body: [
				'How light is an electron? It takes about <b>1,836 electrons</b> to balance one proton. So nearly all of an atom’s mass is in its nucleus.',
				'Sodium has 11 protons, 12 neutrons and 11 electrons. Its mass is $11 + 12 = 23$ units; the electrons add only 0.006 units. The periodic table gives sodium’s mass as 23.0.'
			],
			callout: {
				kind: 'warn',
				text: 'Electrons fill nearly all the room in an atom but carry almost none of its mass. Count only protons and neutrons when you work out an atom’s mass.'
			},
			changes: ['− two nuclei', '+ a balance: 1 proton = 1,836 electrons', '+ sodium’s mass'],
			metrics: { p: 11, n: 12, e: 11, el: 'sodium' },
			scene: {
				entities: {
					bal: balance(400, 110, 1, 1, {
						w: 300,
						leftItems: 1,
						rightItems: 1,
						leftLabel: '1 proton',
						rightLabel: '1,836 electrons',
						leftTone: 'error',
						rightTone: 'blue'
					}),
					na: panel(
						150,
						290,
						500,
						[
							'11 protons, 12 neutrons, 11 electrons',
							'mass ≈ 11 + 12 = 23 units',
							'electrons: $11 \\div 1836 = 0.006$ units',
							'nucleus: 99.97% of the mass'
						],
						{ size: 17, lineH: 30, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Fluorine’s electrons',
			body: [
				'A fluorine atom has 9 protons and 10 neutrons. How many electrons does a neutral fluorine atom have?'
			],
			revealBody: [
				'<b>9 electrons.</b> 9 protons give +9, so 9 electrons (−9) make the total 0. Its mass is about $9 + 10 = 19$ units, matching 19.0 in the periodic table.'
			],
			callout: {
				kind: 'tip',
				text: 'Electrons match protons. Mass counts protons and neutrons. Neutrons never change the charge.'
			},
			changes: [
				'− balance and sodium',
				'+ a fluorine nucleus',
				'+ working',
				'~ (after you answer) the electrons appear'
			],
			metrics: fluorine(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'A neutral fluorine atom has … electrons.',
				answer: 9,
				tolerance: 0,
				hints: [
					{
						values: [10],
						text: 'That is the number of neutrons. Electrons balance the protons’ charge.'
					},
					{
						values: [19],
						text: 'That adds protons and neutrons, which gives the mass. Electrons match the protons only.'
					}
				],
				otherHint: 'Each proton (+1) needs one electron (−1) to cancel it.'
			},
			scene: fluorine(false).scene,
			live: ({ revealed }) => fluorine(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Atoms are built from <b>protons</b> (+1, mass 1), <b>neutrons</b> (0, mass 1) and <b>electrons</b> (−1, mass 1/1836).</li><li>Protons and neutrons make up the nucleus; electrons move around it in shells.</li><li>A neutral atom has <b>as many electrons as protons</b>, so the charges cancel.</li><li>The number of protons decides the element; extra neutrons only add mass.</li><li>An atom’s mass is about protons + neutrons: sodium is $11 + 12 = 23$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the two numbers that describe every atom, the atomic number and the mass number, and how to read them from the periodic table.'
			},
			changes: ['− fluorine', '+ a sodium atom', '+ rules'],
			metrics: { p: 11, n: 12, e: 11, el: 'sodium' },
			scene: {
				entities: {
					na: atom(190, 210, [2, 8, 1], {
						nucleus: '11p\n12n',
						nucleusR: 24,
						r0: 48,
						label: 'sodium'
					}),
					rules: panel(
						410,
						70,
						360,
						[
							'Proton: +1, mass 1, in the nucleus',
							'Neutron: 0, mass 1, in the nucleus',
							'Electron: −1, mass 1/1836, in shells',
							'Neutral atom: electrons = protons',
							'Protons decide the element'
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
			question: 'Which particle adds almost nothing to the mass of an atom?',
			choices: [
				{ text: 'The proton' },
				{ text: 'The neutron' },
				{ text: 'The electron', correct: true },
				{ text: 'They all weigh the same' }
			],
			explain:
				'An electron is about 1,836 times lighter than a proton, so nearly all the mass is in the nucleus.'
		},
		{
			kind: 'number',
			question:
				'A magnesium atom has 12 protons, 12 neutrons and 12 electrons. What is its mass, roughly, in units?',
			answer: 24,
			unit: 'units',
			explain:
				'Protons and neutrons are about 1 unit each and electrons hardly count: $12 + 12 = 24$.'
		}
	]
};

export default lesson;
