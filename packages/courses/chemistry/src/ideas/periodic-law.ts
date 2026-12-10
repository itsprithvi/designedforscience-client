import type { Entity, Tone } from '@dfs/engine';
import { chart, panel, rect, table, text } from '@dfs/kit-math-2d';
import { atom, element, periodicTable, shellsOf } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the periodic law.
 *
 * Built from generic shapes: only the "common idea" tag (rect + text); the
 * rest is the chem kit (periodicTable, atom) and math-kit chart and table.
 *
 * Numbers:
 * - First ionisation energies, kJ/mol (standard data-book values), Z 1–20:
 *   H 1312, He 2372, Li 520, Be 900, B 801, C 1086, N 1402, O 1314, F 1681,
 *   Ne 2081, Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251,
 *   Ar 1521, K 419, Ca 590.
 * - Mendeleev's 1871 predictions: eka-aluminium (gallium, found 1875):
 *   mass 68, density 5.9 g/cm³; found 69.7, 5.9. Eka-silicon (germanium,
 *   found 1886): mass 72, density 5.5 g/cm³; found 72.6, 5.3.
 * - Mass inversions (kit masses): Te 127.6 before I 126.9; Ar 39.9 before
 *   K 39.1. Moseley (1913) tied the order to atomic number.
 * - Half-lives: strontium-90 about 29 years, caesium-137 about 30 years.
 */

type Entities = Record<string, Entity>;

function tag(x: number, y: number): Entities {
	return {
		tagBox: rect(x, y, 170, 34, { tone: 'error', fill: 0.12, width: 2 }),
		tagText: text(x + 85, y + 17, 'COMMON IDEA', { size: 16, tone: 'error' })
	};
}

// ── Step 1: the table as a list to learn ────────────────────────────────────
function myth(): Entities {
	return {
		...tag(40, 24),
		claim: text(495, 41, '“118 boxes in order of weight, to learn by heart”', {
			size: 18,
			tone: 'error',
			w: 540
		}),
		pt: periodicTable(58, 80, {
			layout: 'full',
			cell: 38,
			cellH: 36,
			periods: 7,
			fBlock: true,
			show: 'symbol',
			colorBy: 'none'
		})
	};
}

// ── Step 2: Li, Na, K share one outer electron ──────────────────────────────
const ALKALI: [string, number, number][] = [
	['Li', 3, 150],
	['Na', 11, 400],
	['K', 19, 650]
];

function alkali(): Entities {
	const out: Entities = {
		head: text(400, 40, 'Group 1: one outer electron each', { size: 20, w: 600 })
	};
	ALKALI.forEach(([sym, z, x]) => {
		const sh = shellsOf(z);
		out[`at${sym}`] = atom(x, 190, sh, {
			r0: 24,
			gap: 16,
			nucleusR: 14,
			nucleus: sym,
			outerTone: 'accent',
			crosses: 1
		});
		out[`at${sym}L`] = text(x, 300, `${element(sym)!.name}: ${sh.join(', ')}`, {
			size: 17,
			w: 230
		});
	});
	out.same = text(
		400,
		360,
		'Same outer arrangement → soft, very reactive metals that fizz in water',
		{
			size: 18,
			w: 700,
			tone: 'accent'
		}
	);
	return out;
}

// ── Step 3: a property that repeats ─────────────────────────────────────────
const IE = [
	1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251,
	1521, 419, 590
];
const SYMS = Array.from({ length: 20 }, (_, i) => element(i + 1)!.symbol);

function ionisation(): Entities {
	return {
		head: text(400, 36, 'Energy to pull one electron off an atom (kJ/mol)', { size: 18, w: 640 }),
		ie: chart(80, 80, 680, 270, SYMS, [IE], {
			max: 2500,
			ticks: 500,
			catTones: SYMS.map((s): Tone =>
				['Li', 'Na', 'K'].includes(s) ? 'accent' : ['He', 'Ne', 'Ar'].includes(s) ? 'blue' : 'muted'
			)
		}),
		lowL: text(220, 415, 'orange: group 1 (lowest)', { size: 16, tone: 'accent' }),
		highL: text(560, 415, 'blue: noble gases (highest)', { size: 16, tone: 'blue' })
	};
}

// ── Step 4: slide through the elements ──────────────────────────────────────
function walk(z: number) {
	const el = element(z)!;
	const sh = shellsOf(z);
	const outer = sh[sh.length - 1];
	const full = el.kind === 'noble-gas';
	return {
		scene: {
			entities: {
				at: atom(180, 210, sh, {
					r0: 22,
					gap: 18,
					nucleusR: 14,
					nucleus: el.symbol,
					outerTone: 'accent'
				}),
				atL: text(180, 330, `${el.name} (${z} proton${z === 1 ? '' : 's'})`, { size: 18 }),
				shL: text(180, 362, `electrons: ${sh.join(', ')}`, { size: 17, bold: false }),
				pt: periodicTable(390, 80, {
					layout: 'main',
					cell: 46,
					periods: 4,
					show: 'symbol',
					colorBy: 'none',
					highlight: [el.symbol],
					tones: { [el.symbol]: 'accent' }
				}),
				outL: text(574, 295, `${outer} outer electron${outer === 1 ? '' : 's'}`, {
					size: 18,
					tone: 'accent'
				}),
				outL2: text(
					574,
					322,
					full ? 'a full shell, like every noble gas' : 'like every element in its column',
					{
						size: 17,
						tone: 'accent'
					}
				),
				hint: text(574, 365, 'Down a column: same outer pattern,', { size: 16, bold: false }),
				hint2: text(574, 388, 'with one more shell each time', { size: 16, bold: false })
			}
		}
	};
}

// ── Step 5: Mendeleev's gaps ────────────────────────────────────────────────
function gaps(found: boolean): Entities {
	const q = (v: string) => (found ? v : '?');
	return {
		pt: periodicTable(40, 90, {
			layout: 'main',
			cell: 40,
			periods: 4,
			show: 'symbol',
			colorBy: 'none',
			unknown: found ? [] : ['Ga', 'Ge'],
			highlight: ['Ga', 'Ge'],
			tones: found ? { Ga: 'result', Ge: 'result' } : {}
		}),
		head: text(
			400,
			40,
			found ? 'By 1886 both had been found' : 'Mendeleev, 1871: two gaps, two predictions',
			{
				size: 20,
				w: 700,
				tone: found ? 'result' : 'ink'
			}
		),
		tab: table(
			390,
			90,
			[
				['', 'predicted', 'found'],
				['gallium: mass', '68', q('69.7')],
				['density (g/cm³)', '5.9', q('5.9')],
				['germanium: mass', '72', q('72.6')],
				['density (g/cm³)', '5.5', q('5.3')]
			],
			{ colW: [160, 110, 100], rowH: 40 }
		),
		note: text(400, 380, 'He trusted the repeating pattern more than the list of known elements.', {
			size: 17,
			w: 720
		})
	};
}

// ── Step 6: lookalikes in the body ──────────────────────────────────────────
function lookalikes(): Entities {
	return {
		pt: periodicTable(40, 80, {
			layout: 'main',
			cell: 40,
			periods: 6,
			show: 'symbol',
			colorBy: 'none',
			highlight: ['Ca', 'Sr', 'K', 'Cs'],
			tones: { Ca: 'blue', Sr: 'error', K: 'blue', Cs: 'error' }
		}),
		info: panel(
			400,
			80,
			370,
			[
				'Sr sits under Ca:',
				'strontium-90 can end up in bones',
				'Cs sits under K:',
				'caesium-137 spreads like potassium'
			],
			{ title: 'Same column, similar chemistry', size: 17, lineH: 36 }
		),
		note: text(585, 300, 'Both are radioactive leftovers', { size: 16, bold: false }),
		note2: text(585, 322, 'of nuclear tests and accidents.', { size: 16, bold: false })
	};
}

// ── Step 7: not by weight ───────────────────────────────────────────────────
function notWeight(): Entities {
	const te = element('Te')!;
	const io = element('I')!;
	const ar = element('Ar')!;
	const k = element('K')!;
	return {
		pt: periodicTable(30, 80, {
			layout: 'main',
			cell: 46,
			periods: 5,
			show: 'mass',
			colorBy: 'none',
			highlight: ['Te', 'I', 'Ar', 'K'],
			tones: { Te: 'accent', I: 'accent', Ar: 'blue', K: 'blue' }
		}),
		swap: panel(
			420,
			80,
			350,
			[`Te ${te.mass} comes before I ${io.mass}`, `Ar ${ar.mass} comes before K ${k.mass}`],
			{ title: 'Out of order by mass', size: 18 }
		),
		why: text(595, 250, 'The order is by atomic number', { size: 17, tone: 'accent' }),
		why2: text(595, 274, '(protons), not by mass.', { size: 17, tone: 'accent' }),
		fam: text(595, 330, 'Same column means alike,', { size: 16, bold: false }),
		fam2: text(595, 352, 'not identical.', { size: 16, bold: false })
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		pt: periodicTable(58, 70, {
			layout: 'full',
			cell: 38,
			cellH: 36,
			periods: 7,
			fBlock: true,
			show: 'symbol',
			colorBy: 'none',
			highlight: ['Li', 'Na', 'K', 'Rb', 'Cs', 'Fr'],
			tones: { Li: 'accent', Na: 'accent', K: 'accent', Rb: 'accent', Cs: 'accent', Fr: 'accent' }
		}),
		cap: text(400, 30, 'A column = a family with the same outer electrons', {
			size: 18,
			w: 600,
			tone: 'accent'
		})
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['building-the-table', 'groups-and-periods', 'electron-shells', 'alkali-metals'],
	lesson: {
		id: 'periodic-law',
		title: 'The periodic table: a pattern, not a list',
		summary:
			'It looks like 118 boxes to memorise. It is really a repeating pattern, so reliable that Mendeleev used it to predict elements no one had found yet.',
		level: 'beginner',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'State the periodic law in one sentence', step: 2 },
			{ text: 'Link an element’s column to its outer electrons', step: 4 },
			{ text: 'Explain how Mendeleev predicted missing elements', step: 5 },
			{ text: 'Say why the table is not ordered by mass', step: 7 }
		],
		metrics: [],
		steps: [
			{
				short: 'A wall of boxes',
				chapter: 'problem',
				title: 'Is the table a list to memorise?',
				body: [
					'Many people remember the <b>periodic table</b> as a chart on the classroom wall: every element sorted by weight, to learn by heart for a test.',
					'If that were all it is, why is it this odd shape, with a tall column at each end and gaps across the top?'
				],
				changes: ['+ the full periodic table', '+ the common idea'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Properties repeat',
				body: [
					'<b>Line the elements up by atomic number (the number of protons) and their properties repeat in a regular pattern, because the arrangement of their outer electrons repeats.</b>',
					'Lithium, sodium and potassium each have one electron in their outer shell, and they behave alike: soft metals that react fast with water. Each row of the table ends where the pattern starts again, so each column is a family.'
				],
				callout: {
					kind: 'insight',
					text: '“Periodic” means repeating, as in the phases of the Moon. The shape of the table is the repeat.'
				},
				changes: ['− the table', '+ lithium, sodium and potassium atoms'],
				scene: { entities: alkali() }
			},
			{
				short: 'See it repeat',
				chapter: 'explore',
				title: 'A property that rises and falls',
				body: [
					'Here is one property for the first 20 elements: the energy needed to pull one electron off an atom (its first ionisation energy).',
					'It climbs across each row to a peak at a noble gas (helium, neon, argon), then <b>crashes</b> at the next group 1 metal (lithium, sodium, potassium), and climbs again. The ups and downs are not perfectly smooth, but the repeat is clear.'
				],
				changes: ['− the atoms', '+ a bar chart for elements 1–20'],
				scene: { entities: ionisation() }
			},
			{
				short: 'Walk the table',
				chapter: 'explore',
				title: 'Outer electrons set the column',
				body: [
					'Drag the slider through the first 20 elements. Each step adds one proton and one electron. Watch the outer shell (orange) fill up, then start again in a new shell.',
					'Elements with the same number of outer electrons land <b>in the same column</b>. Helium is the odd one: it has only 2 outer electrons, but its shell is full, so it sits with the noble gases.'
				],
				changes: ['− the chart', '+ an atom', '+ the main table', '+ slider: atomic number'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'z', label: 'Atomic number (protons)', min: 1, max: 20, step: 1, value: 11 }
					]
				},
				scene: walk(11).scene,
				live: (v) => walk(Math.max(1, Math.min(20, Math.round(Number(v.z)))))
			},
			{
				short: 'Mendeleev’s gaps',
				chapter: 'explore',
				title: 'Predicting elements nobody had seen',
				body: [
					'In 1869 Dmitri Mendeleev arranged the known elements so that families lined up, and he <b>left gaps</b> where the pattern said an element was missing. In 1871 he predicted their properties.',
					'Switch to 1886. Gallium (found in 1875) and germanium (found in 1886) matched his predictions closely. This did much to convince chemists the pattern was real.'
				],
				changes: [
					'− the atom',
					'+ Mendeleev’s gaps',
					'+ his predictions',
					'+ toggle: 1871 or 1886'
				],
				interact: {
					kind: 'toggle',
					key: 'year',
					label: 'Year',
					value: '1871',
					options: [
						{ value: '1871', label: '1871' },
						{ value: '1886', label: '1886' }
					]
				},
				scene: { entities: gaps(false) },
				live: (v) => ({ scene: { entities: gaps(String(v.year) === '1886') } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Lookalikes your body can’t tell apart',
				body: [
					'Strontium sits right under calcium, so the body treats it much like calcium. That is why radioactive <b>strontium-90</b> (half-life about 29 years), released by nuclear tests and accidents, can build up in bones.',
					'Caesium sits under potassium, so <b>caesium-137</b> (half-life about 30 years) spreads through the body much as potassium does. Health agencies track both for exactly this reason.'
				],
				changes: ['− the predictions', '+ calcium and strontium', '+ potassium and caesium'],
				scene: { entities: lookalikes() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Not by weight, and not exact copies',
				body: [
					'The order is not by mass. Tellurium (127.6) comes before iodine (126.9), and argon (39.9) before potassium (39.1), because iodine belongs with the halogens and potassium with the alkali metals. In 1913 Henry Moseley showed the true order is <b>atomic number</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'The table is not a list sorted by weight to memorise. And a second mix-up: elements in the same column are alike, not identical. Going down a group, properties shift step by step (caesium reacts far more violently than lithium), while across a row they change a lot.'
				},
				changes: ['− the radioactive lookalikes', '+ masses', '+ two "out of order" pairs'],
				scene: { entities: notWeight() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Ordered by atomic number, the elements’ properties repeat in a regular pattern: the periodic law.</li><li>The repeat comes from outer electrons: each column shares the same outer arrangement.</li><li>Mendeleev left gaps and predicted gallium and germanium before they were found.</li><li>The order is by protons, not mass, and a column is a family, not a set of copies.</li></ul>'
				],
				changes: ['− the masses', '+ the full table with group 1 marked'],
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'What sets the order of the elements in the modern periodic table?',
				choices: [
					{ text: 'Their atomic mass (how heavy the atoms are)' },
					{ text: 'Their atomic number (protons in the nucleus)', correct: true },
					{ text: 'The year each was discovered' },
					{ text: 'How common each one is on Earth' }
				],
				explain:
					'The order is by atomic number; going by mass alone would put tellurium after iodine and argon after potassium.'
			},
			{
				kind: 'choice',
				question: 'Why do sodium and potassium behave so alike?',
				choices: [
					{ text: 'They have almost the same mass' },
					{ text: 'They were discovered by the same chemist' },
					{ text: 'They have the same number of protons' },
					{ text: 'Each has one electron in its outer shell', correct: true }
				],
				explain:
					'Chemistry is mostly about outer electrons, and both have one, so they sit in the same column.'
			},
			{
				kind: 'choice',
				question: 'Why did Mendeleev’s table win chemists over?',
				choices: [
					{ text: 'He left gaps and correctly predicted elements found later', correct: true },
					{ text: 'It listed every element that exists' },
					{ text: 'It was the first list sorted by weight' }
				],
				explain:
					'Gallium and germanium turned up with the properties he had predicted, which showed the pattern was real.'
			}
		]
	}
};

export default study;
