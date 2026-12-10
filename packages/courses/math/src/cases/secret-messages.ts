import type { Entity } from '@dfs/engine';
import { card, counter, dot, panel, rect, segment, text, tileRow } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/secret-messages.md
 * Diffie–Hellman on a 23-place clock with base 5. Asha's private power is 6
 * (she sends 5⁶ → 8), Ben's is 15 (he sends 5¹⁵ → 19); both reach 5⁹⁰ → 2.
 * The clock is 23 dots k0…k22 with numbers n0…n22; people keep ids asha,
 * ben, eve so they slide between steps.
 */

type Entities = Record<string, Entity>;

const P = 23;
const G = 5;
const powMod = (b: number, e: number) => {
	let r = 1;
	for (let i = 0; i < e; i++) r = (r * b) % P;
	return r;
};

// Clock geometry
const CX = 400;
const CY = 228;
const R = 150;
const RL = 180;
const ang = (k: number) => ((-90 + (k * 360) / P) * Math.PI) / 180;
const at = (k: number, r: number) => ({
	x: CX + r * Math.cos(ang(k)),
	y: CY + r * Math.sin(ang(k))
});

/** The clock face; `hand` points at a place, `marked` places are tinted. */
function clock(hand: number, marked: number[] = []): Entities {
	const out: Entities = {};
	for (let k = 0; k < P; k++) {
		const d = at(k, R);
		const l = at(k, RL);
		const isHand = k === hand;
		out[`k${k}`] = dot(d.x, d.y, {
			r: isHand ? 11 : 7,
			tone: isHand ? 'result' : marked.includes(k) ? 'accent' : 'muted'
		});
		out[`n${k}`] = text(l.x, l.y, String(k), {
			size: 15,
			tone: isHand ? 'result' : marked.includes(k) ? 'accent' : 'ink'
		});
	}
	const h = at(hand, R - 16);
	out.hand = segment(CX, CY, h.x, h.y, { tone: 'result', width: 4, arrow: 'end' });
	out.hub = dot(CX, CY, { r: 6, tone: 'ink' });
	return out;
}

function clockStep(n: number): Entities {
	const v = powMod(G, n);
	const prev = powMod(G, n - 1);
	const marked = Array.from({ length: n - 1 }, (_, i) => powMod(G, i + 1));
	const prod = prev * G;
	return {
		...clock(v, marked),
		ctr: text(CX, CY + 40, `$5^{${n}}$ → ${v}`, { size: 22, tone: 'result' }),
		w1: text(690, 150, n === 1 ? 'start: 1' : `last place: ${prev}`, { size: 17 }),
		w2: text(690, 190, `$${prev} \\times 5 = ${prod}$`, { size: 17 }),
		w3: text(690, 230, `$${prod} \\div 23$:`, { size: 17 }),
		w4: text(690, 262, `remainder ${v}`, { size: 17, tone: 'result' })
	};
}

/** Asha, Ben, Eve and the public line. */
function people(
	eveAt: [number, number] = [400, 340],
	eveName = 'Eve (reads everything)'
): Entities {
	return {
		asha: counter(100, 190, { style: 'person', r: 46, tone: 'blue' }),
		ashaL: text(100, 260, 'Asha', { size: 18, tone: 'blue' }),
		ben: counter(700, 190, { style: 'person', r: 46, tone: 'teal' }),
		benL: text(700, 260, 'Ben', { size: 18, tone: 'teal' }),
		line: segment(165, 190, 635, 190, { tone: 'muted', width: 3, dashed: true }),
		lineL: text(400, 222, 'public line', { size: 15, tone: 'muted' }),
		eve: counter(eveAt[0], eveAt[1], { style: 'person', r: 40, tone: 'error' }),
		eveL: text(eveAt[0], eveAt[1] + 62, eveName, { size: 15, tone: 'error' })
	};
}

function exchange(): Entities {
	return {
		pub: card(400, 50, 'public: clock 23, base 5', { w: 280, h: 46, size: 17 }),
		ashaS: card(100, 80, "Asha's secret: 6", { w: 160, h: 44, size: 15, tone: 'accent' }),
		benS: card(700, 80, "Ben's secret: 15", { w: 160, h: 44, size: 15, tone: 'accent' }),
		m1: card(290, 190, '8', { w: 50, h: 44, size: 22, tone: 'blue' }),
		m2: card(510, 190, '19', { w: 50, h: 44, size: 22, tone: 'teal' }),
		eveSees: text(400, 262, 'Eve sees: 23, 5, 8, 19', { size: 15, tone: 'error' })
	};
}

function mixing(revealed: boolean): Entities {
	return {
		...people(),
		...exchange(),
		ashaR: text(100, 300, '$19^6$ → 2', { size: 20, tone: 'result' }),
		benR: text(700, 300, revealed ? '$8^{15}$ → 2' : '$8^{15}$ → ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

const TRIES = Array.from({ length: 8 }, (_, i) => `$5^{${i + 1}}$→${powMod(G, i + 1)}`);

const lesson: CaseStudyInput['lesson'] = {
	id: 'secret-messages',
	title: 'Agreeing a secret in public',
	summary:
		'Two people agree a secret number while a listener reads every message. A clock and the laws of powers make it work.',
	level: 'beginner',
	minutes: 7,
	version: 1,
	metrics: [
		{ key: 'asha', label: 'Asha sends' },
		{ key: 'ben', label: 'Ben sends' },
		{ key: 'secret', label: 'Shared secret' }
	],
	steps: [
		{
			short: 'Talking in public',
			chapter: 'problem',
			title: 'Can you agree a secret while someone listens?',
			body: [
				'Asha is in Pune and Ben is in London. Every message between them passes through computers that anyone could read. Call the listener <b>Eve</b>: she copies every message.',
				"Asha and Ben want to agree a <b>secret number</b> to lock their chats with. They have never met. Can they agree one in public, so that Eve still can't work it out?"
			],
			changes: ['+ Asha, Ben and Eve', '+ public line', '+ secret = ?'],
			metrics: { asha: '?', ben: '?', secret: '?' },
			scene: {
				entities: {
					...people(),
					q: text(400, 120, 'secret = ?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A 23-hour clock',
			chapter: 'technique',
			title: 'A clock that wraps around',
			body: [
				'Picture a clock with 23 places, numbered 0 to 22. Counting past 22 takes you back to 0, like a normal clock going past 12.',
				'So 25 on this clock lands on <b>2</b>. You can find the place without counting: divide by 23 and keep the <b>remainder</b>. 25 ÷ 23 = 1 remainder 2.'
			],
			callout: {
				kind: 'tip',
				text: 'A remainder is what is left over after sharing into equal groups. Here it is always 0 to 22.'
			},
			changes: ['− people', '+ 23-place clock', '+ hand at 2'],
			metrics: { asha: '?', ben: '?', secret: '?' },
			scene: {
				entities: {
					...clock(2),
					ctr: text(CX, CY + 40, '25 → 2', { size: 22, tone: 'result' }),
					w1: text(690, 190, '$25 \\div 23$', { size: 18 }),
					w2: text(690, 230, '= 1 remainder 2', { size: 18, tone: 'result' }),
					w3: text(110, 190, 'after 22', { size: 18, tone: 'muted' }),
					w4: text(110, 225, 'comes 0', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Powers on the clock',
			chapter: 'explore',
			title: 'Powers of 5 jump around',
			body: [
				'Now work out powers of 5 on the clock: $5^1, 5^2, 5^3, \\dots$ Each time, multiply the last place by 5 and keep the remainder after dividing by 23.',
				"Slide the power up. The places <b>jump around with no pattern</b>: 5, 2, 10, 4, 20, 8, … Given only the place, it's hard to tell which power landed there."
			],
			changes: ['+ slider', '~ hand follows the power', '+ marks on earlier places'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Power of 5', min: 1, max: 22, step: 1, value: 1 }]
			},
			metrics: { asha: '?', ben: '?', secret: '?' },
			scene: { entities: clockStep(1) },
			live: (vars) => ({ scene: { entities: clockStep(Number(vars.n)) } })
		},
		{
			short: 'Public and private',
			chapter: 'technique',
			title: 'Each keeps a private power',
			body: [
				'Asha and Ben agree in public: clock 23, base 5. Then each picks a <b>private</b> power and tells no one. Asha picks 6, Ben picks 15.',
				'Asha works out $5^6$ on the clock: <b>8</b>, and sends it. Ben works out $5^{15}$: <b>19</b>, and sends it. Eve sees 23, 5, 8 and 19, but never 6 or 15.'
			],
			changes: ['− clock', '+ people, public card and private cards', '+ messages 8 and 19'],
			metrics: { asha: 8, ben: 19, secret: '?' },
			scene: {
				entities: {
					...people(),
					...exchange(),
					ashaR: text(100, 300, '$5^6$ → 8', { size: 20, tone: 'blue' }),
					benR: text(700, 300, '$5^{15}$ → 19', { size: 20, tone: 'teal' })
				}
			}
		},
		{
			short: 'Mixing in',
			chapter: 'predict',
			title: "Each uses the other's number",
			body: [
				"Asha takes Ben's 19 and raises it to <b>her</b> private power, 6, on the clock. She gets 2.",
				"Ben takes Asha's 8 and raises it to <b>his</b> private power, 15."
			],
			revealBody: [
				'Ben gets <b>2</b> too. Asha and Ben now share the secret number 2, and it never travelled along the line.'
			],
			predict: {
				question: 'What does Ben get?',
				choices: [
					{ text: '2, the same as Asha', correct: true },
					{
						text: '19',
						hint: "19 is what Ben sent. Now he works with Asha's 8 and his own 15."
					},
					{
						text: '14, from 8 × 19 on the clock',
						hint: "Multiplying the two public numbers is something Eve could do too. It can't be the secret."
					},
					{
						text: 'Some other number: they used different numbers',
						hint: 'They did. But both really worked out 5 to some power, twice. Which power?'
					}
				]
			},
			changes: ["+ Asha's result 2", "+ Ben's result ?", "~ (after the reveal) Ben's result → 2"],
			metrics: { asha: 8, ben: 19, secret: '?' },
			scene: { entities: mixing(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: mixing(true) }, metrics: { asha: 8, ben: 19, secret: 2 } }
					: {}
		},
		{
			short: 'Why they match',
			chapter: 'derive',
			title: 'The same power, worked out twice',
			body: [
				"Asha's 19 is $5^{15}$, so she worked out $(5^{15})^6$. A power of a power <b>multiplies the exponents</b>: that is $5^{15 \\times 6} = 5^{90}$.",
				"Ben's 8 is $5^6$, so he worked out $(5^6)^{15} = 5^{6 \\times 15} = 5^{90}$. Same number! On the clock it doesn't matter whether you wrap after every step or only at the end, so both land on the same place, 2."
			],
			changes: ['− people', '+ panel of working'],
			metrics: { asha: 8, ben: 19, secret: 2 },
			scene: {
				entities: {
					work: panel(
						150,
						70,
						500,
						[
							'Asha: $19^6 = (5^{15})^6 = 5^{15 \\times 6} = 5^{90}$',
							'Ben: $8^{15} = (5^{6})^{15} = 5^{6 \\times 15} = 5^{90}$',
							'$15 \\times 6 = 6 \\times 15 = 90$',
							'$5^{90}$ on the 23-clock → 2'
						],
						{ size: 20, lineH: 52, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'What Eve faces',
			chapter: 'insight',
			title: "Eve's only way in: try every power",
			body: [
				'To find the secret, Eve needs a private power: which power of 5 lands on 8? There is no pattern to follow back, so she must try $5^1, 5^2, 5^3, \\dots$ one by one.',
				'On this tiny clock she finds 6 after six tries. Real systems use a clock with <b>more than 600 digits</b>. Trying the powers one by one would take every computer on Earth far longer than the age of the universe.'
			],
			callout: {
				kind: 'warn',
				text: 'Small numbers are only for learning. With a 23-place clock Eve cracks the secret in seconds. The method is only safe when the clock is enormous.'
			},
			changes: ['− panel', '+ people again', "+ Eve's row of tries"],
			metrics: { asha: 8, ben: 19, secret: 2 },
			scene: {
				entities: {
					...people([80, 340], 'Eve'),
					...exchange(),
					tries: tileRow(150, 335, TRIES, {
						w: 76,
						h: 54,
						gap: 2,
						size: 18,
						tone: 'error',
						faded: [6, 7]
					}),
					found: rect(150 + 5 * 78 - 3, 331, 82, 62, { tone: 'result', fill: 0, width: 4 }),
					hunt: text(470, 310, 'Eve hunts for the power that gives 8', {
						size: 16,
						tone: 'error'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a clock of 23, a number lands on its remainder after dividing by 23.</li><li>Each person keeps a private power and sends 5 to that power, in public.</li><li>Each raises the other\'s number to their own power: $(5^{15})^6 = (5^6)^{15} = 5^{90}$, so both get the same secret.</li><li>The listener would have to try power after power, which is hopeless on a huge clock.</li></ul>',
				'This is the Diffie–Hellman key exchange, published in 1976. Bigger, cleverer versions of it set up the padlock in your browser and in messaging apps.'
			],
			callout: {
				kind: 'next',
				text: 'Maths used: division with remainders, exponents and the laws of exponents.'
			},
			changes: ["− Eve's tries", '+ shared secret 2 on both sides'],
			metrics: { asha: 8, ben: 19, secret: 2 },
			scene: { entities: mixing(true) }
		}
	]
};

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['division-as-sharing', 'exponents', 'laws-of-exponents'],
	lesson
};

export default study;
