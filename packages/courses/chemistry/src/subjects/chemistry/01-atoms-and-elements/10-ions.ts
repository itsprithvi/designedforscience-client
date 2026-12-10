import { atom, element, shellsOf } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/10-ions.md
 * Atoms and ions use the module-03 shell radii (30, 52, 74, 96) with the
 * element symbol in the nucleus; ions use the kit's `charge` brackets.
 *
 * Checks (python3): Na+ 11 − 10 = +1 (2, 8); Cl− 17 − 18 = −1 (2, 8, 8);
 * Mg2+ 12 − 10; Al3+ 13 − 10; O2− 8 − 10; Ca2+ 20 − 2 = 18 electrons
 * (wrong: 22, 20, 2).
 */

const R = { r0: 30, gap: 22 };
const NAME = (z: number) => element(z)!.name.toLowerCase();

/** Charge as the kit draws it on brackets: '+', '2+', '−', '2−'. */
const bracket = (c: number) =>
	c === 0 ? undefined : `${Math.abs(c) === 1 ? '' : Math.abs(c)}${c > 0 ? '+' : '−'}`;
/** mhchem formula: Na+, Mg^2+, Cl-, O^2-. */
const formula = (sym: string, c: number) =>
	c === 0
		? `$\\ce{${sym}}$`
		: `$\\ce{${sym}${Math.abs(c) === 1 ? '' : '^' + Math.abs(c)}${c > 0 ? '+' : '-'}}$`;
const signed = (c: number) => (c > 0 ? `+${c}` : c < 0 ? `−${-c}` : '0');

// ── Step 2: sodium loses an electron ───────────────────────────────────────
function sodium(revealed: boolean) {
	return {
		scene: {
			entities: {
				na: atom(250, 215, revealed ? [2, 8] : [2, 8, 1], {
					...R,
					nucleus: 'Na',
					outerTone: 'accent',
					charge: revealed ? '+' : undefined
				}),
				what: text(570, 120, 'sodium loses its 1 outer electron', { size: 18 }),
				ch: revealed
					? text(570, 225, '$\\ce{Na+}$: charge +1', { size: 26, tone: 'result' })
					: text(570, 225, 'charge = ?', { size: 26, tone: 'unknown' }),
				...(revealed
					? {
							lost: counter(430, 330, { r: 7, tone: 'blue' }),
							lostL: text(430, 365, 'lost electron', { size: 16, bold: false })
						}
					: {})
			}
		},
		metrics: {
			p: 11,
			e: revealed ? 10 : 11,
			ch: revealed ? '+1' : '?',
			sp: revealed ? 'sodium ion' : 'sodium atom'
		}
	};
}

// ── Step 5: make an ion ────────────────────────────────────────────────────
function build(p: number, e: number) {
	const c = p - e;
	const sym = element(p)!.symbol;
	const ion = c !== 0;
	const note =
		Math.abs(c) > 3
			? text(590, 400, 'real ions: charges up to about ±3', { size: 16, tone: 'muted' })
			: ion && [2, 10, 18].includes(e)
				? text(590, 400, 'full outer shell', { size: 18, tone: 'result' })
				: undefined;
	return {
		scene: {
			entities: {
				a: atom(220, 225, e > 0 ? shellsOf(e) : [], {
					...R,
					nucleus: sym,
					outerTone: 'accent',
					charge: bracket(c)
				}),
				name: text(590, 90, `${NAME(p)} ${ion ? 'ion' : 'atom'}`, { size: 24 }),
				form: text(590, 160, formula(sym, c), { size: 44 }),
				info: panel(
					420,
					230,
					355,
					[`protons: +${p}`, `electrons: ${e === 0 ? '0' : '−' + e}`, `charge: ${signed(c)}`],
					{ size: 17, highlight: 2 }
				),
				...(note ? { note } : {})
			}
		},
		metrics: { p, e, ch: signed(c), sp: `${NAME(p)} ${ion ? 'ion' : 'atom'}` }
	};
}

// ── Step 7: calcium ────────────────────────────────────────────────────────
function calcium(revealed: boolean) {
	return {
		scene: {
			entities: {
				ca: atom(220, 225, revealed ? [2, 8, 8] : [2, 8, 8, 2], {
					...R,
					nucleus: 'Ca',
					outerTone: 'accent',
					charge: revealed ? '2+' : undefined
				}),
				work: panel(
					420,
					120,
					355,
					[
						'calcium: 20 protons',
						'loses 2 electrons',
						revealed ? '$\\ce{Ca^2+}$: 18 electrons' : '$\\ce{Ca^2+}$: ? electrons'
					],
					{ size: 18, highlight: 2 }
				)
			}
		},
		metrics: { p: 20, e: revealed ? 18 : '?', ch: '+2', sp: 'calcium ion' }
	};
}

const lesson: LessonInput = {
	id: 'ions',
	title: 'Ions: atoms that gain or lose electrons',
	summary:
		'An ORS packet lists sodium as Na⁺ and chloride as Cl⁻. Take electrons away from atoms and add them on, and find out what those little charges mean.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['electron-shells'],
	metrics: [
		{ key: 'p', label: 'Protons' },
		{ key: 'e', label: 'Electrons' },
		{ key: 'ch', label: 'Charge' },
		{ key: 'sp', label: 'Particle' }
	],
	goals: [
		{
			text: 'Say that an ion is an atom (or group of atoms) with a charge, made by losing or gaining electrons',
			step: 2
		},
		{ text: 'Work out an ion’s charge as protons − electrons', step: 3 },
		{
			text: 'Explain that atoms lose or gain electrons to reach a full outer shell: metals form positive ions, non-metals negative ions',
			step: 4
		},
		{
			text: 'Write ions such as $\\ce{Na+}$, $\\ce{Mg^2+}$, $\\ce{Cl-}$ and $\\ce{O^2-}$',
			step: 6
		}
	],
	steps: [
		{
			short: 'The ORS packet',
			chapter: 'problem',
			title: 'What do the + and − on an ORS packet mean?',
			body: [
				'After a bad stomach upset or a long, sweaty day in the sun, a doctor may tell you to drink ORS, oral rehydration solution. The packet lists what is inside: sodium as $\\ce{Na+}$, potassium as $\\ce{K+}$ and chloride as $\\ce{Cl-}$.',
				'A sodium atom is neutral. <b>So what do the little + and − mean?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'ORS puts back the water and salts your body loses. The charged particles in it are the same ones your blood and nerves use.'
			},
			changes: ['+ an ORS packet', '+ a question mark'],
			metrics: { p: '?', e: '?', ch: '?', sp: '?' },
			scene: {
				entities: {
					pack: rect(80, 80, 260, 290, { tone: 'teal', fill: 0.12 }),
					ors: text(210, 125, 'ORS', { size: 40 }),
					l1: text(210, 195, 'sodium $\\ce{Na+}$', { size: 20, bold: false }),
					l2: text(210, 240, 'potassium $\\ce{K+}$', { size: 20, bold: false }),
					l3: text(210, 285, 'chloride $\\ce{Cl-}$', { size: 20, bold: false }),
					l4: text(210, 330, 'glucose', { size: 20, bold: false }),
					ask: text(570, 180, 'what do + and − mean?', { size: 22 }),
					q: text(570, 265, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Lose an electron',
			chapter: 'predict',
			title: 'Sodium loses its outer electron',
			body: [
				'Sodium is 2, 8, 1: one lonely electron in its outer shell. When sodium reacts, it loses that electron. What charge is left on the sodium?'
			],
			revealBody: [
				'<b>+1.</b> Sodium still has 11 protons (+11) but now only 10 electrons (−10). One positive charge is left over. A charged atom is called an <b>ion</b>: this one is a sodium ion, $\\ce{Na+}$.',
				'It is still sodium: it has 11 protons. It has neon’s arrangement, 2, 8, but it is not neon.'
			],
			callout: {
				kind: 'concept',
				text: 'The square brackets and the + show the whole particle carries the charge.'
			},
			changes: [
				'− the ORS packet',
				'+ a sodium atom',
				'~ (after you answer) it loses an electron and becomes Na⁺'
			],
			metrics: sodium(false).metrics,
			predict: {
				question: 'After losing one electron, sodium’s charge is…',
				choices: [
					{
						text: '−1',
						hint: 'It lost a negative electron, so the negatives are now fewer than the positives.'
					},
					{ text: '+1', correct: true },
					{ text: '0, still neutral', hint: '11 protons and 10 electrons no longer cancel.' },
					{
						text: 'none: it has turned into neon',
						hint: 'The element is decided by protons. Sodium still has 11, so it’s still sodium.'
					}
				]
			},
			scene: sodium(false).scene,
			live: ({ revealed }) => sodium(revealed === true)
		},
		{
			short: 'Count the charges',
			chapter: 'derive',
			title: 'Charge = protons − electrons',
			body: [
				'Each proton is +1 and each electron −1, so an ion’s <b>charge = protons − electrons</b>. Sodium: $11 - 10 = +1$.',
				'Chlorine, 2, 8, 7, does the opposite: it <b>gains</b> one electron. Then it has 17 protons and 18 electrons: $17 - 18 = -1$. This negative ion is called a <b>chloride</b> ion, $\\ce{Cl-}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Ions form by moving electrons, never protons. The protons are locked in the nucleus; change them and you would have a different element.'
			},
			changes: ['~ the sodium ion moves left', '+ a chloride ion', '+ charge sums'],
			metrics: { p: '11, 17', e: '10, 18', ch: '+1, −1', sp: 'Na⁺, Cl⁻' },
			scene: {
				entities: {
					na: atom(200, 150, [2, 8], { ...R, nucleus: 'Na', outerTone: 'accent', charge: '+' }),
					cl: atom(590, 150, [2, 8, 8], { ...R, nucleus: 'Cl', outerTone: 'teal', charge: '−' }),
					naP: panel(
						40,
						270,
						330,
						['11 protons: +11', '10 electrons: −10', 'charge: +1 → $\\ce{Na+}$'],
						{
							size: 17,
							highlight: 2
						}
					),
					clP: panel(
						430,
						270,
						340,
						['17 protons: +17', '18 electrons: −18', 'charge: −1 → $\\ce{Cl-}$'],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Full shells',
			chapter: 'insight',
			title: 'Why sodium loses and chlorine gains',
			body: [
				'Remember: a full outer shell is very stable. Sodium can reach one by losing 1 electron; chlorine by gaining 1. Each takes the shortest route.',
				'Metals, on the left of the periodic table, have few outer electrons, so they <b>lose</b> them and form <b>positive ions</b>. Non-metals, on the right, have nearly full outer shells, so they <b>gain</b> electrons and form <b>negative ions</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Sodium’s lost electron has to go somewhere. In table salt, it went to chlorine: salt is made of $\\ce{Na+}$ and $\\ce{Cl-}$ ions.'
			},
			changes: [
				'~ the ions shrink into a diagram',
				'+ the atoms they came from',
				'+ full outer shells'
			],
			metrics: { p: '11, 17', e: '10, 18', ch: '+1, −1', sp: 'Na⁺, Cl⁻' },
			scene: {
				entities: {
					na0: atom(120, 120, [2, 8, 1], { ...R, nucleus: 'Na', outerTone: 'accent' }),
					ar1: segment(205, 120, 275, 120, { arrow: 'end', tone: 'muted' }),
					na: atom(350, 120, [2, 8], { ...R, nucleus: 'Na', outerTone: 'accent', charge: '+' }),
					t1: text(610, 120, 'loses 1: $\\ce{Na+}$ is 2, 8', { size: 18 }),
					cl0: atom(120, 320, [2, 8, 7], { ...R, nucleus: 'Cl', outerTone: 'teal' }),
					ar2: segment(205, 320, 255, 320, { arrow: 'end', tone: 'muted' }),
					cl: atom(350, 320, [2, 8, 8], { ...R, nucleus: 'Cl', outerTone: 'teal', charge: '−' }),
					t2: text(610, 320, 'gains 1: $\\ce{Cl-}$ is 2, 8, 8', { size: 18 }),
					full: text(605, 220, 'both now have a full outer shell', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Make an ion',
			chapter: 'explore',
			title: 'Make your own ions',
			body: [
				'Pick an element with the protons slider, then add or take away electrons. Start with magnesium, 2, 8, 2: take away 2 electrons and you get $\\ce{Mg^2+}$, with a full outer shell.',
				'Try oxygen (8 protons) with 10 electrons: $\\ce{O^2-}$. Look for the ions that end up with 2, 10 or 18 electrons, like the noble gases.'
			],
			callout: {
				kind: 'insight',
				text: 'Hydrogen can lose its only electron. What is left is a bare proton, $\\ce{H+}$, which is what makes acids acidic.'
			},
			changes: ['− the two rows', '+ a particle you build', '+ sliders: protons and electrons'],
			metrics: build(12, 12).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p', label: 'Protons', min: 1, max: 20, step: 1, value: 12 },
					{ key: 'e', label: 'Electrons', min: 0, max: 20, step: 1, value: 12 }
				]
			},
			scene: build(12, 12).scene,
			live: (v) =>
				build(
					Math.min(20, Math.max(1, Math.round(Number(v.p)))),
					Math.min(20, Math.max(0, Math.round(Number(v.e))))
				)
		},
		{
			short: 'Writing ions',
			chapter: 'technique',
			title: 'How to write an ion',
			body: [
				'Write the charge at the top right of the symbol: the <b>number first, then the sign</b>. Magnesium loses 2 electrons, so it is $\\ce{Mg^2+}$. For a charge of 1, leave out the 1: $\\ce{Na+}$, $\\ce{Cl-}$.',
				'Positive ions keep the element’s name: sodium ion, magnesium ion. Negative ions change their ending to <b>-ide</b>: chlorine becomes chloride, oxygen becomes oxide.'
			],
			callout: {
				kind: 'tip',
				text: 'The number of electrons lost or gained is the size of the charge: lose 3 → 3+, gain 2 → 2−.'
			},
			changes: ['− the particle you built', '+ a table of five ions', '+ how to write the charge'],
			metrics: { p: '−', e: '−', ch: '−', sp: '−' },
			scene: {
				entities: {
					tbl: table(
						60,
						60,
						[
							['atom', 'arrangement', 'change', 'ion'],
							['sodium', '2, 8, 1', 'lose 1', '$\\ce{Na+}$'],
							['magnesium', '2, 8, 2', 'lose 2', '$\\ce{Mg^2+}$'],
							['aluminium', '2, 8, 3', 'lose 3', '$\\ce{Al^3+}$'],
							['oxygen', '2, 6', 'gain 2', '$\\ce{O^2-}$'],
							['chlorine', '2, 8, 7', 'gain 1', '$\\ce{Cl-}$']
						],
						{ colW: [170, 170, 150, 190], rowH: 48, header: true, size: 18 }
					),
					how: text(400, 395, 'charge at the top right: number first, then the sign', { size: 18 })
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Electrons in a calcium ion',
			body: [
				'Calcium, in your bones and in chuna (slaked lime), has 20 protons and 20 electrons. It forms the ion $\\ce{Ca^2+}$. How many electrons does a calcium ion have?'
			],
			revealBody: [
				'<b>18.</b> To get a charge of 2+, calcium loses its 2 outer electrons: $20 - 2 = 18$. Check: $20 - 18 = +2$. Its arrangement is 2, 8, 8, like argon.'
			],
			callout: {
				kind: 'tip',
				text: 'Positive ion: fewer electrons than protons. Negative ion: more electrons than protons.'
			},
			changes: ['− the table', '+ a calcium atom', '~ (after you answer) it becomes Ca²⁺'],
			metrics: calcium(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'A calcium ion, Ca²⁺, has … electrons.',
				answer: 18,
				tolerance: 0,
				hints: [
					{ values: [22], text: 'A positive ion has lost electrons, not gained them.' },
					{ values: [20], text: 'That is the neutral atom. The ion has lost 2.' },
					{ values: [2], text: '2 is how many it lost. How many are left?' }
				],
				otherHint: 'Charge = protons − electrons, so 20 − electrons = 2.'
			},
			scene: calcium(false).scene,
			live: ({ revealed }) => calcium(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>ion</b> is a charged particle made when an atom loses or gains electrons. Protons never change.</li><li><b>Charge = protons − electrons</b>: $\\ce{Na+}$ has 11 and 10.</li><li>Atoms lose or gain electrons to reach a <b>full outer shell</b>.</li><li>Metals lose electrons and form <b>positive</b> ions; non-metals gain them and form <b>negative</b> ions.</li><li>Write the charge top right, number then sign: $\\ce{Mg^2+}$, $\\ce{Cl-}$. Negative ions end in -ide.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the periodic table, where an element’s place tells you its shells, and so which ions it forms.'
			},
			changes: ['− calcium', '+ a sodium ion', '+ rules'],
			metrics: { p: 11, e: 10, ch: '+1', sp: 'sodium ion' },
			scene: {
				entities: {
					na: atom(200, 200, [2, 8], {
						...R,
						nucleus: 'Na',
						outerTone: 'accent',
						charge: '+',
						label: '$\\ce{Na+}$: 11 protons, 10 electrons'
					}),
					rules: panel(
						385,
						80,
						390,
						[
							'Ion: atom that lost or gained electrons',
							'Charge = protons − electrons',
							'Metals lose → positive ions',
							'Non-metals gain → negative ions',
							'Write it: $\\ce{Mg^2+}$, $\\ce{O^2-}$'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Sulfur is 2, 8, 6. Which ion does it form?',
			choices: [
				{ text: '$\\ce{S^2+}$' },
				{ text: '$\\ce{S-}$' },
				{ text: '$\\ce{S^6+}$' },
				{ text: '$\\ce{S^2-}$', correct: true }
			],
			explain:
				'Sulfur is a non-metal with 6 outer electrons, so it gains 2 to fill its outer shell, making the sulfide ion with a charge of 2−.'
		},
		{
			kind: 'number',
			question:
				'An aluminium atom has 13 protons. How many electrons does an aluminium ion, $\\ce{Al^3+}$, have?',
			answer: 10,
			unit: 'electrons',
			explain: 'A charge of 3+ means 3 electrons were lost: $13 - 3 = 10$.'
		}
	]
};

export default lesson;
