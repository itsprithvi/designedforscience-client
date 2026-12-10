import type { Entity } from '@dfs/engine';
import { group, machine, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Gödel's incompleteness theorems.
 * Pictures are built from generic boxes (group, style 'box'), text and arrows:
 * "true statements about whole numbers" as a big box, "provable from the
 * rules" as a box inside it, and Gödel's statement G in the gap between them.
 * Simplification (said in the lesson): the two-case argument assumes rules
 * that never prove a false statement; Gödel (with Rosser's 1936 refinement)
 * needs only that they never contradict themselves.
 */

type Entities = Record<string, Entity>;
type Tone = 'blue' | 'given' | 'error' | 'accent' | 'teal' | 'muted' | 'unknown' | 'result' | 'ink';

const tag = (x: number, y: number, words: string, w = 190): Entities => ({
	tagBox: group(x, y, w, 40, { style: 'box', tone: 'unknown', dashed: true }),
	tagText: text(x, y, words, { size: 16, tone: 'unknown' })
});

/** A box with one or two lines of words in it. */
const node = (
	id: string,
	x: number,
	y: number,
	w: number,
	lines: string[],
	tone: Tone = 'blue'
): Entities => {
	const out: Entities = {
		[`${id}Box`]: group(x, y, w, lines.length > 1 ? 62 : 44, { style: 'box', tone })
	};
	lines.forEach((l, i) => {
		out[`${id}T${i}`] = text(x, y + (i - (lines.length - 1) / 2) * 24, l, {
			size: 16,
			tone: 'ink'
		});
	});
	return out;
};

const G_NAMES = ['G', 'G₁', 'G₂', 'G₃'];

/** True statements (outer box), provable ones (inner box), and the unprovable G's. */
function landscape(added: number, o: { items?: boolean } = {}): Entities {
	const innerW = 300 + 60 * added;
	const innerX = 60 + innerW / 2;
	const out: Entities = {
		truth: group(345, 235, 610, 290, {
			style: 'box',
			tone: 'result',
			label: 'true statements about whole numbers'
		}),
		prov: group(innerX, 245, innerW, 210, {
			style: 'box',
			tone: 'blue',
			filled: true,
			label: added
				? `provable with ${added} new ${added === 1 ? 'rule' : 'rules'}`
				: 'provable from the rules'
		})
	};
	if (o.items ?? true) {
		out.i1 = text(210, 200, '2 + 2 = 4', { size: 17, tone: 'ink' });
		out.i2 = text(210, 245, 'infinitely many primes', { size: 17, tone: 'ink' });
		out.i3 = text(210, 290, '√2 is irrational', { size: 17, tone: 'ink' });
	}
	for (let k = 0; k <= added; k++) {
		const inside = k < added;
		const x = inside ? 60 + 300 + 60 * k + 30 : 60 + innerW + 50;
		out[`g${k}`] = text(x, inside ? 245 : 235, G_NAMES[k]!, {
			size: 26,
			tone: inside ? 'blue' : 'error'
		});
	}
	return out;
}

function caseChain(mode: 'yes' | 'no'): Entities {
	const yes = mode === 'yes';
	return {
		...node('gs', 400, 70, 520, ['G says: “G cannot be proved from these rules.”'], 'accent'),
		...node(
			'c1',
			400,
			165,
			460,
			[yes ? 'Suppose the rules DO prove G.' : 'Suppose the rules can NOT prove G.'],
			'blue'
		),
		a1: segment(400, 92, 400, 141, { tone: 'ink', width: 2.5, arrow: 'end' }),
		...node(
			'c2',
			400,
			265,
			460,
			yes
				? ['Then what G says is false,', 'so the rules proved a false statement.']
				: ['Then what G says is true:', 'G really cannot be proved.'],
			yes ? 'error' : 'teal'
		),
		a2: segment(400, 187, 400, 232, { tone: 'ink', width: 2.5, arrow: 'end' }),
		...node(
			'c3',
			400,
			370,
			460,
			[yes ? 'Impossible for honest rules ✗' : 'G is true but unprovable ✓'],
			yes ? 'error' : 'result'
		),
		a3: segment(400, 297, 400, 346, { tone: 'ink', width: 2.5, arrow: 'end' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['irrational-numbers-and-surds', 'pythagoras-theorem', 'number-systems'],
	lesson: {
		id: 'godel-incompleteness',
		title: "Gödel's incompleteness: maths is not broken",
		summary:
			'Gödel did not prove that maths is broken or that nothing can be known. He proved something stranger: no single consistent rulebook can prove every truth about whole numbers.',
		level: 'intermediate',
		minutes: 8,
		requires: [],
		version: 1,
		goals: [
			{ text: "Say what Gödel's first incompleteness theorem actually claims", step: 2 },
			{ text: 'Follow the "this statement cannot be proved" argument', step: 4 },
			{ text: 'See why adding more rules never closes the gap', step: 5 },
			{ text: 'Name what the theorem does not say', step: 7 }
		],
		metrics: [
			{ key: 'rules', label: 'Rulebook' },
			{ key: 'gap', label: 'Unprovable truth' }
		],
		steps: [
			{
				short: 'Is maths broken?',
				chapter: 'problem',
				title: 'Did Gödel break maths?',
				body: [
					'In 1931 a young logician in his mid-twenties, Kurt Gödel, published a result that is still quoted everywhere, often like this: "Gödel proved that maths is broken" or "Gödel showed that nothing can be known for sure".',
					"If that were true, why do engineers still trust Pythagoras' theorem, and why do mathematicians still write proofs? What did he actually prove?"
				],
				changes: ['+ the popular version, labelled "common idea"'],
				metrics: { rules: '?', gap: '?' },
				scene: {
					entities: {
						...tag(400, 90, 'common idea'),
						m1: text(400, 170, '“Maths is broken.”', { size: 26, tone: 'unknown' }),
						m2: text(400, 230, '“Nothing can be known for sure.”', { size: 26, tone: 'unknown' }),
						m3: text(400, 290, '“Every truth is relative.”', { size: 26, tone: 'unknown' }),
						who: text(400, 380, 'Kurt Gödel, 1931', { size: 18, tone: 'muted' })
					}
				}
			},
			{
				short: 'True but unprovable',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>In any rulebook for maths that never contradicts itself and is strong enough to do ordinary arithmetic, there are true statements about whole numbers that its rules can never prove.</b>',
					'In the picture, the green box holds every true statement about whole numbers. The blue box holds those the rules can prove. Gödel showed the blue box can never fill the green one: there is always a true statement, called G, left outside.'
				],
				callout: {
					kind: 'concept',
					text: 'A rulebook here means a fixed list of starting facts (axioms) plus rules of logic, so exact that a computer could check every proof.'
				},
				changes: [
					'− popular quotes',
					'+ true statements (green)',
					'+ provable statements (blue)',
					'+ G in the gap'
				],
				metrics: { rules: 'one fixed rulebook', gap: 'G' },
				scene: {
					entities: {
						...landscape(0),
						r1: text(720, 170, 'true, and', { size: 18, tone: 'ink' }),
						r2: text(720, 200, 'provable', { size: 18, tone: 'blue' }),
						r3: text(720, 270, 'true, but', { size: 18, tone: 'ink' }),
						r4: text(720, 300, 'not provable', { size: 18, tone: 'error' })
					}
				}
			},
			{
				short: 'A proof machine',
				chapter: 'explore',
				title: 'A rulebook is a proof machine',
				body: [
					'Picture the rulebook as a machine. Feed in the axioms, apply the rules of logic step by step, and out come <b>theorems</b>: statements the rules prove. In principle it could print every theorem, one by one.',
					'Gödel\'s trick was to give every statement and every proof a code number. Then "statement number $n$ has a proof" becomes a fact about whole numbers, so arithmetic can talk about its own proofs.'
				],
				changes: ['− boxes', '+ proof machine: axioms in, theorems out', '+ code numbers'],
				metrics: { rules: 'axioms + logic', gap: '?' },
				scene: {
					entities: {
						pm: machine(400, 170, 'rules of logic', {
							w: 200,
							h: 90,
							input: 'axioms',
							output: 'theorems'
						}),
						ax1: text(150, 270, '0 is a number', { size: 16, tone: 'ink' }),
						ax2: text(150, 300, 'every number has a next', { size: 16, tone: 'ink' }),
						ax3: text(150, 330, '…', { size: 16, tone: 'ink' }),
						th1: text(650, 270, '2 + 2 = 4', { size: 16, tone: 'result' }),
						th2: text(650, 300, 'infinitely many primes', { size: 16, tone: 'result' }),
						th3: text(650, 330, '…', { size: 16, tone: 'result' }),
						code: text(400, 395, 'Gödel: every statement ↔ a code number', {
							size: 18,
							tone: 'accent'
						})
					}
				}
			},
			{
				short: '"I can\'t be proved"',
				chapter: 'derive',
				title: 'The statement that talks about itself',
				body: [
					'Using the code numbers, Gödel built a statement G about whole numbers that, decoded, says: <b>"G cannot be proved from these rules."</b> Switch between the two cases.',
					'If the rules proved G, they would prove something false. If they cannot prove G, then G is true. So, for rules that never prove false statements, G is <b>true but unprovable</b>.'
				],
				callout: {
					kind: 'tip',
					text: "Simplified: this two-case version assumes the rules never prove anything false. Gödel's real proof, sharpened by Barkley Rosser in 1936, needs only that the rules never contradict themselves."
				},
				changes: ['− machine', '+ G', '+ the two cases'],
				metrics: { rules: 'honest rules', gap: '?' },
				interact: {
					kind: 'toggle',
					key: 'case',
					label: 'Suppose',
					value: 'yes',
					options: [
						{ value: 'yes', label: 'G is provable' },
						{ value: 'no', label: 'G is not provable' }
					]
				},
				scene: { entities: caseChain('yes') },
				live: (vars) => {
					const mode = String(vars.case) === 'no' ? 'no' : 'yes';
					return {
						scene: { entities: caseChain(mode) },
						metrics: {
							rules: 'honest rules',
							gap: mode === 'no' ? 'G: true, unprovable' : 'contradiction'
						}
					};
				}
			},
			{
				short: 'Add more rules?',
				chapter: 'explore',
				title: 'Just add G as a new rule?',
				body: [
					'Since G is true, why not add it to the rulebook as a new axiom? Then G is provable. Slide to add new rules, one at a time.',
					"Each time, the bigger rulebook is still a rulebook, so Gödel's method builds a <b>new</b> true statement it cannot prove. The blue box grows, but it never fills the green one."
				],
				changes: ['~ new rules added', '~ provable box grows', '+ a new unprovable G each time'],
				metrics: { rules: 'original rules', gap: 'G' },
				interact: {
					kind: 'slider',
					controls: [{ key: 'added', label: 'New rules added', min: 0, max: 3, value: 0 }]
				},
				scene: { entities: landscape(0) },
				live: (vars) => {
					const k = Math.max(0, Math.min(3, Math.round(Number(vars.added))));
					return {
						scene: { entities: landscape(k) },
						metrics: {
							rules: k ? `+ ${k} new ${k === 1 ? 'rule' : 'rules'}` : 'original rules',
							gap: G_NAMES[k]!
						}
					};
				}
			},
			{
				short: 'Where you meet it',
				chapter: 'insight',
				title: 'Where you meet it',
				body: [
					"In the 1920s David Hilbert hoped for one rulebook that could prove every true statement and prove itself safe. Gödel's <b>second</b> theorem ended that hope: such a rulebook, if it never contradicts itself, cannot prove that it never contradicts itself.",
					"Five years later Alan Turing showed a close cousin for computers: no program can decide, for every program, whether it will ever stop. And real statements do fall in the gap: Goodstein's theorem about certain number sequences is true, but in 1982 Kirby and Paris showed that the standard rules for whole numbers (Peano arithmetic) cannot prove it; stronger rules can."
				],
				changes: ['− boxes', '+ timeline'],
				metrics: { rules: 'Peano arithmetic', gap: 'Goodstein' },
				scene: {
					entities: {
						tl: table(
							40,
							80,
							[
								['when', 'what happened'],
								['1920s', 'Hilbert hopes for one complete, provably safe rulebook'],
								['1931', 'Gödel: impossible for any consistent rulebook that can do arithmetic'],
								['1936', 'Turing: no program can tell whether every program stops'],
								['1982', "Goodstein's theorem: true, but not provable from Peano's rules"]
							],
							{ colW: [110, 610], rowH: 56, size: 16, highlightRow: 2 }
						)
					}
				}
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					"It does not say maths is broken or that nothing can be known. Every proof that was correct stays correct: Pythagoras' theorem, the infinity of primes and the irrationality of √2 are as solid as ever. Gödel himself proved his theorem with an ordinary, careful proof.",
					'It also needs its conditions. Rulebooks too weak for arithmetic can be complete: whole-number arithmetic with addition only (no multiplication) can prove or disprove every statement it can express. And it is a theorem about formal rulebooks, not about minds, laws of nature or "all truth".'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: "Gödel proved maths is broken." Truth: proofs still work; no single consistent rulebook (strong enough for arithmetic) can prove every truth about whole numbers. Second mix-up: "true but unprovable" always means unprovable from one particular rulebook; a stronger rulebook may prove it.'
				},
				changes: ['− timeline', '+ what stays true', '+ what the theorem says'],
				metrics: { rules: 'any strong enough', gap: 'always some' },
				scene: {
					entities: {
						h1: text(210, 70, 'still proved, still true', { size: 18, tone: 'result' }),
						...node('ok1', 210, 140, 300, ["Pythagoras' theorem"], 'teal'),
						...node('ok2', 210, 210, 300, ['infinitely many primes'], 'teal'),
						...node('ok3', 210, 280, 300, ['√2 is irrational'], 'teal'),
						h2: text(590, 70, 'what Gödel added', { size: 18, tone: 'accent' }),
						...node(
							'nb1',
							590,
							150,
							320,
							['no consistent rulebook proves', 'every whole-number truth'],
							'accent'
						),
						...node(
							'nb2',
							590,
							260,
							320,
							['a consistent rulebook cannot', 'prove its own consistency'],
							'accent'
						),
						x1: text(400, 380, 'not: “maths is broken”', { size: 20, tone: 'error' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Any consistent rulebook strong enough for arithmetic leaves some true statements about whole numbers unprovable.</li><li>The key statement says, in code, "I cannot be proved from these rules".</li><li>Adding it as a new rule only creates a new unprovable statement; such a rulebook also cannot prove its own consistency.</li><li>Maths is not broken: proofs still work, but no single consistent rulebook proves every truth about whole numbers.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'See a classic proof at work in "√2 on the number line; surds".'
				},
				changes: ['+ summary'],
				metrics: { rules: 'any strong enough', gap: 'always some' },
				scene: { entities: landscape(3) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: "What did Gödel's first incompleteness theorem show?",
				choices: [
					{ text: 'Mathematics contradicts itself, so proofs cannot be trusted' },
					{ text: 'Nothing in mathematics can be known for certain' },
					{
						text: 'A consistent rulebook strong enough for arithmetic leaves some true statements unprovable',
						correct: true
					}
				],
				explain:
					'Gödel showed a limit of fixed rulebooks, not that maths is broken or that nothing can be known.'
			},
			{
				kind: 'choice',
				question: "You add Gödel's statement G to the rulebook as a new axiom. What happens?",
				choices: [
					{ text: 'The new rulebook proves every true statement' },
					{ text: 'The new rulebook has its own new unprovable true statement', correct: true },
					{ text: 'The rulebook now contradicts itself' },
					{ text: 'G becomes false' }
				],
				explain:
					'The bigger rulebook is still a rulebook strong enough for arithmetic, so the same method builds a new statement it cannot prove.'
			},
			{
				kind: 'choice',
				question: "After Gödel, is the proof of Pythagoras' theorem still valid?",
				choices: [
					{
						text: 'Yes: a correct proof stays correct; Gödel showed some truths lack proofs',
						correct: true
					},
					{ text: 'No: Gödel showed every proof might be wrong' },
					{ text: 'Only until someone finds its Gödel statement' }
				],
				explain:
					'Incompleteness says some true statements cannot be proved from given rules; it does not undo proofs that exist.'
			}
		]
	}
};

export default study;
