import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the square–cube law (why giant ants and 10-metre people cannot
 * be scaled-up copies).
 *
 * Facts:
 * - Scale every length by k: areas grow by k², volumes (and so mass, at the
 *   same density) by k³. Strength of a bone or muscle depends on its
 *   cross-section area, so load per cm² of bone grows by k.
 * - To keep the load per cm² the same, bone area must grow by k³, so bone
 *   width by k^1.5: ×10 longer → √1000 ≈ 31.6 × wider. Galileo made this
 *   argument, with a drawing of a small and a large bone, in Two New
 *   Sciences (1638).
 * - Human: 1.8 m, 70 kg; ×10 → 18 m and 70,000 kg (70 tonnes).
 * - Mouse about 20 g, African elephant about 6,000 kg: mass ratio 300,000,
 *   cube root ≈ 67. Large mammals also stand with straighter legs, which
 *   lowers bone stress (Biewener 1989). Adult elephants cannot jump.
 * - Insects: air enters through spiracles and travels through tracheae;
 *   oxygen moves along the finer tubes mostly by diffusion (large insects
 *   also pump air). Diffusion time grows with distance squared: twice as far
 *   takes about four times as long. Late Carboniferous (about 300 million
 *   years ago) griffinflies such as Meganeura had wingspans of about 70 cm;
 *   atmospheric oxygen then is estimated at around 30 % (models differ).
 *   The oxygen explanation is widely accepted but debated (others: no
 *   flying vertebrate predators yet).
 * - Blue whale: the largest animal known, water carries most of its weight.
 * Built from generic shapes: the cubes, the block "animals" on legs, the
 * load bar, the trachea diagram, the bone comparison.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

/** "Common idea" tag: marks a belief, not a fact. */
const tag = (x: number, y: number, w: number, s: string): Entities => ({
	tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.12, width: 1.5, dashed: true }),
	tagL: T(x + w / 2, y + 17, s, 15, { tone: 'error' })
});

/** A cube in oblique view: front face bottom-left corner at (x, y), side a. */
function cube(id: string, x: number, y: number, a: number, tone: Tone): Entities {
	const d = a * 0.4;
	return {
		[`${id}F`]: rect(x, y - a, a, a, { tone, fill: 0.25, width: 2 }),
		[`${id}T`]: polygon([x, y - a, x + d, y - a - d, x + a + d, y - a - d, x + a, y - a], {
			tone,
			fill: 0.12,
			width: 2
		}),
		[`${id}S`]: polygon([x + a, y - a, x + a + d, y - a - d, x + a + d, y - d, x + a, y], {
			tone,
			fill: 0.35,
			width: 2
		})
	};
}

/**
 * A block "animal" scaled by k: a body on two legs standing on y = 390.
 * u = 9k px; body 2u × u; legs 1.5u tall, leg width lw (default 0.25u).
 */
function beast(id: string, cx: number, k: number, tone: Tone, lw?: number, legTone?: Tone) {
	const u = 9 * k;
	const w = lw ?? 0.25 * u;
	const top = 390 - 1.5 * u - u;
	return {
		[`${id}B`]: rect(cx - u, top, 2 * u, u, { tone, fill: 0.25, width: 2 }),
		[`${id}L1`]: rect(cx - 0.7 * u - w / 2, 390 - 1.5 * u, w, 1.5 * u, {
			tone: legTone ?? 'given',
			fill: 0.45,
			width: 1.5
		}),
		[`${id}L2`]: rect(cx + 0.7 * u - w / 2, 390 - 1.5 * u, w, 1.5 * u, {
			tone: legTone ?? 'given',
			fill: 0.45,
			width: 1.5
		})
	} as Entities;
}

const ground = (x0 = 30, x1 = 770): Entities => ({
	ground: segment(x0, 390, x1, 390, { tone: 'muted', width: 2 })
});

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ── Step 1: giant ants in films ─────────────────────────────────────────────
function myth(): Entities {
	return {
		...ground(),
		ant1: animal(130, 362, 'insect', { s: 0.3 }),
		ant1L: T(130, 420, 'a real ant: about 5 mm', 15, { bold: false }),
		ant2: animal(500, 280, 'insect', { s: 1.4 }),
		ant2L: T(500, 420, 'the film ant: a truck-sized copy', 15, { bold: false }),
		...tag(330, 40, 340, 'common idea: scale it up and it works'),
		q: T(130, 200, 'same shape,', 18, { tone: 'unknown' }),
		q2: T(130, 226, 'only bigger?', 18, { tone: 'unknown' })
	};
}

// ── Step 2: cubes ───────────────────────────────────────────────────────────
function cubes(): Entities {
	return {
		...ground(),
		...cube('c1', 120, 390, 60, 'blue'),
		...cube('c2', 420, 390, 120, 'accent'),
		c1L: T(150, 270, 'side 1', 17, { tone: 'blue' }),
		c2L: T(504, 190, 'side 2', 17, { tone: 'accent' }),
		p: panel(30, 30, 300, ['side ×2 → area ×4, volume ×8', 'side ×3 → area ×9, volume ×27'], {
			title: 'Scale every length by k',
			size: 15,
			lineH: 30
		}),
		p2: panel(470, 30, 300, ['area (strength) grows as $k^2$', 'volume (weight) grows as $k^3$'], {
			title: 'The rule',
			size: 15,
			lineH: 30,
			highlight: 1
		})
	};
}

// ── Step 3: twice as big ────────────────────────────────────────────────────
function twice(): Entities {
	return {
		...ground(),
		...beast('s', 170, 4, 'blue'),
		...beast('g', 500, 8, 'accent'),
		sL: T(170, 420, 'original', 16, { tone: 'blue' }),
		gL: T(500, 420, 'every length ×2', 16, { tone: 'accent' }),
		p: panel(
			560,
			30,
			220,
			[
				'weight: ×8',
				'leg cross-section: ×4',
				'load on each cm²:',
				'$8 \\div 4 = 2$: twice the load'
			],
			{ title: 'Twice as long', size: 15, lineH: 30, highlight: 3 }
		)
	};
}

// ── Step 4: the slider ──────────────────────────────────────────────────────
function scaled(k: number) {
	const e: Entities = {
		...ground(),
		...beast('s', 50, 1, 'blue'),
		...beast('g', 230, k, 'accent'),
		sL: T(50, 420, 'original', 15, { tone: 'blue' }),
		gL: T(230, 420, `every length ×${k}`, 15, { tone: 'accent' }),
		p: panel(
			420,
			30,
			360,
			[
				`length: ×${k}`,
				`bone cross-section (strength): ×${fmt(k * k)}`,
				`weight (volume): ×${fmt(k ** 3)}`,
				`load on each cm² of bone: ×${k}`,
				`a 1.8 m, 70 kg person → ${(1.8 * k).toFixed(1)} m, ${fmt(70 * k ** 3)} kg`
			],
			{ title: 'Scale factor k', size: 15, lineH: 30, highlight: 3 }
		),
		barBox: rect(420, 300, 360, 30, { tone: 'muted', fill: 0, width: 1.5 }),
		bar: rect(420, 300, 36 * k, 30, { tone: k >= 5 ? 'error' : 'given', fill: 0.5, width: 0 }),
		barL: T(600, 280, 'load on each cm² of bone', 15, { bold: false }),
		bar1: T(456, 346, '×1', 14, { bold: false, tone: 'muted' }),
		bar10: T(780, 346, '×10', 14, { bold: false, tone: 'muted', anchor: 'end' })
	};
	return {
		scene: { entities: e },
		metrics: { scale: `×${k}`, load: `×${k}` }
	};
}

// ── Step 5: thicker bones ───────────────────────────────────────────────────
function thicker(): Entities {
	const k = 4;
	const thin = 0.25 * 9 * k; // 9 px
	const thick = thin * Math.sqrt(k); // width ×8 of the original instead of ×4
	return {
		...ground(),
		...beast('s', 210, k, 'muted', thin, 'error'),
		...beast('g', 560, k, 'accent', thick, 'result'),
		crack1: polygon([210 - 25.2 - 6, 352, 210 - 25.2 + 3, 362, 210 - 25.2 - 4, 372], {
			open: true,
			tone: 'error',
			width: 2.5
		}),
		sL: T(210, 420, 'scaled-up copy: bones ×4 wide', 15, { tone: 'error' }),
		gL: T(560, 420, 'redesigned: bones ×8 wide', 15, { tone: 'result' }),
		p: panel(
			200,
			30,
			400,
			[
				'every length ×4 → weight ×64',
				'same load per cm² needs bone area ×64',
				'so bone width ×8, not ×4 ($\\sqrt{64} = 8$)'
			],
			{ title: 'Keep the bones as safe as before', size: 15, lineH: 30, highlight: 2 }
		)
	};
}

// ── Step 6: insects breathe through tubes ───────────────────────────────────
function insects(): Entities {
	const tubes = (id: string, x: number, w: number, h: number, tone: Tone): Entities => {
		const e: Entities = {
			[`${id}Body`]: rect(x, 260 - h / 2, w, h, { tone: 'given', fill: 0.2, width: 2 })
		};
		[0.3, 0.7].forEach((f, i) => {
			const sx = x + w * f;
			e[`${id}Sp${i}`] = circle(sx, 260 - h / 2, 6, { tone: 'ink', filled: true });
			e[`${id}Tu${i}`] = polygon(
				[sx, 260 - h / 2, sx + 4, 260 - h / 4, sx - 4, 260, sx + 2, 260 + h / 4],
				{ open: true, tone, width: 3 }
			);
		});
		return e;
	};
	return {
		...tubes('s', 70, 120, 60, 'blue'),
		...tubes('g', 300, 240, 120, 'accent'),
		sL: T(130, 340, 'tubes 1 unit long', 15, { tone: 'blue' }),
		gL: T(420, 340, 'every length ×2', 15, { tone: 'accent' }),
		spL: T(70, 150, 'spiracles: holes in the body wall', 15, { anchor: 'start', bold: false }),
		spA: segment(140, 162, 106, 222, { tone: 'muted', width: 1.2, arrow: 'end' }),
		p: panel(580, 150, 200, ['distance ×2', 'diffusion time: about ×4'], {
			title: 'Oxygen by diffusion',
			size: 15,
			lineH: 30,
			highlight: 1
		}),
		fos: T(
			400,
			395,
			'About 300 million years ago: griffinflies with wings about 70 cm across,',
			15,
			{
				bold: false
			}
		),
		fos2: T(400, 420, 'when the air held an estimated 30 % oxygen (21 % today)', 15, {
			bold: false,
			tone: 'accent'
		}),
		head: T(400, 60, 'Air reaches insect cells through tubes called tracheae', 18)
	};
}

// ── Step 7: mouse and elephant ──────────────────────────────────────────────
function elephant(): Entities {
	return {
		...ground(),
		...beast('s', 120, 1.2, 'blue', 0.25 * 9 * 1.2),
		...beast('a', 330, 9, 'muted', 0.25 * 9 * 9, 'error'),
		...beast('g', 600, 9, 'accent', 0.25 * 9 * 9 * 2.2, 'result'),
		sL: T(120, 420, 'mouse, about 20 g', 15, { tone: 'blue' }),
		aL: T(330, 420, 'mouse shape, elephant size', 15, { tone: 'error' }),
		gL: T(620, 420, 'elephant: column legs', 15, { tone: 'result' }),
		p: panel(
			40,
			30,
			720,
			[
				'elephant about 6,000 kg ÷ mouse about 20 g = 300,000 times the mass',
				'$\\sqrt[3]{300{,}000} \\approx 67$: as if every length were ×67',
				'with mouse-shaped legs, each cm² of bone would carry about ×67 the load'
			],
			{ title: 'Mouse to elephant', size: 15, lineH: 30, highlight: 2 }
		)
	};
}

// ── Step 8: what it does not say ────────────────────────────────────────────
function notSay(): Entities {
	return {
		w1: panel(
			30,
			40,
			360,
			[
				'the blue whale, the largest animal known',
				'water carries most of its weight',
				'big land animals: thick, straight legs'
			],
			{
				title: 'Big is possible',
				size: 15,
				lineH: 30
			}
		),
		w2: panel(
			410,
			40,
			360,
			[
				'ant muscle is not stronger stuff',
				'small size: lots of strength per gram',
				'scale an ant up and that advantage goes'
			],
			{
				title: 'Ants are not super-strong',
				size: 15,
				lineH: 30
			}
		),
		ant1: animal(590, 330, 'insect', { s: 0.6 }),
		whale: animal(210, 330, 'whale', { s: 0.9 })
	};
}

function recap(): Entities {
	return {
		...ground(),
		...cube('c1', 60, 390, 50, 'blue'),
		...cube('c2', 190, 390, 100, 'accent'),
		p: panel(
			400,
			60,
			380,
			[
				'length ×k → area ×$k^2$, volume ×$k^3$',
				'load on each cm² of bone: ×k',
				'big animals need thicker bones',
				'tubes and diffusion keep insects small'
			],
			{ title: 'Square–cube law', size: 15, lineH: 32 }
		)
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['skeleton', 'breathing-in-other-animals', 'insects-and-their-cousins'],
	lesson: {
		id: 'square-cube-law',
		title: 'The square–cube law: why giant ants can’t exist',
		summary:
			'Monster films scale an ant up to the size of a truck. Make anything ten times bigger and its weight grows a thousand times, but its strength only a hundred. See why elephants need column legs and why insects stay small.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'State how area and volume change when lengths are scaled by k', step: 2 },
			{ text: 'Explain why load on the bones grows as an animal gets bigger', step: 4 },
			{ text: 'Explain why large animals have relatively thicker bones', step: 5 },
			{ text: 'Explain why breathing through tubes limits insect size', step: 6 }
		],
		metrics: [
			{ key: 'scale', label: 'Scale factor' },
			{ key: 'load', label: 'Load on each cm² of bone' }
		],
		steps: [
			{
				short: 'Giant ants',
				chapter: 'problem',
				title: 'Could an ant the size of a truck walk?',
				body: [
					'Monster films love giant ants, spiders and apes: the same animal, only blown up to the size of a truck or a building. A common idea is that <b>a bigger copy would work like the small one</b>, only stronger.',
					'Galileo showed why it would not, almost 400 years ago. The reason is a rule about shapes, not about animals.'
				],
				changes: ['+ a real ant', '+ a film ant, the same shape scaled up', '+ "common idea" tag'],
				metrics: { scale: '?', load: '?' },
				scene: { entities: myth() }
			},
			{
				short: 'Area vs volume',
				chapter: 'insight',
				title: 'Area grows slower than volume',
				body: [
					'<b>Make every length k times bigger, and areas grow k² times but volumes grow k³ times.</b> This is the <b>square–cube law</b>.',
					'For animals it matters because the strength of a bone or muscle depends on its cross-section area, while weight depends on volume. So as size goes up, weight outruns strength.'
				],
				changes: ['− the ants', '+ two cubes', '+ the rule'],
				metrics: { scale: '?', load: '?' },
				scene: { entities: cubes() }
			},
			{
				short: 'Twice as long',
				chapter: 'derive',
				title: 'Double every length',
				body: [
					'Take a simple animal: a body on two legs. Double every length. Its volume, and so its weight, grows $2^3 = 8$ times.',
					'Each leg is twice as wide and twice as deep, so its cross-section grows only $2^2 = 4$ times. Eight times the weight on four times the bone: <b>each square centimetre of bone carries twice the load</b>.'
				],
				changes: ['− the cubes', '+ a block animal and its ×2 copy', '+ the working'],
				metrics: { scale: '×2', load: '×2' },
				scene: { entities: twice() }
			},
			{
				short: 'Scale it up',
				chapter: 'explore',
				title: 'Drag the scale factor',
				body: [
					'Drag the slider to scale every length from 1 to 10 times. The load on each square centimetre of bone grows in step with k: <b>ten times longer means ten times the load</b> on every bit of bone.',
					'Scale a 1.8 m, 70 kg person by 10 and you get an 18 m giant weighing about 70 tonnes, on thigh bones with only 100 times the cross-section. (In this picture the bones are treated as simple columns.)'
				],
				changes: ['~ the ×2 copy becomes ×k', '+ slider: scale factor', '+ load bar'],
				metrics: scaled(4).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'k', label: 'Scale factor k', min: 1, max: 10, step: 1, value: 4 }]
				},
				scene: scaled(4).scene,
				live: (v) => scaled(Math.max(1, Math.min(10, Math.round(Number(v.k)))))
			},
			{
				short: 'Thicker bones',
				chapter: 'explore',
				title: 'How big animals cope',
				body: [
					'To keep each square centimetre of bone as safe as before, bone area must grow as fast as weight, $k^3$. So bone <b>width</b> must grow faster than length: for ×4 longer, ×8 wider.',
					'Galileo drew exactly this in 1638: a small bone and a bone three times longer but far thicker. Big animals do have somewhat thicker bones for their size, though less than this rule asks; they also stand on straighter legs, which lowers the bending stress on their bones.'
				],
				changes: [
					'− slider',
					'+ a scaled copy with thin legs',
					'+ a redesigned copy with thick legs'
				],
				metrics: { scale: '×4', load: '×4 thin legs, ×1 thick legs' },
				scene: { entities: thicker() }
			},
			{
				short: 'Insects and air',
				chapter: 'explore',
				title: 'Why insects stay small',
				body: [
					'Insects have no lungs. Air enters holes in the body wall, the <b>spiracles</b>, and travels through branching air tubes, the <b>tracheae</b>. In the finest tubes oxygen moves mostly by diffusion (large insects also pump air).',
					'Diffusion slows sharply with distance: twice as far takes about four times as long. A much bigger insect would struggle to get oxygen deep inside fast enough, <b>at today’s 21 % oxygen</b>. The biggest insects ever lived when the air is thought to have held more. (This is the leading explanation, though still debated.)'
				],
				changes: [
					'− the block animals',
					'+ a small and a ×2 body with air tubes',
					'+ the fossil giants'
				],
				metrics: { scale: '×2', load: '?' },
				scene: { entities: insects() }
			},
			{
				short: 'Mouse to elephant',
				chapter: 'insight',
				title: 'Where you meet it: an elephant’s legs',
				body: [
					'An African elephant weighs about 6,000 kg, a mouse about 20 g: 300,000 times more. That is like scaling every length by about 67, since $67^3 \\approx 300{,}000$.',
					'On mouse-shaped legs each square centimetre of bone would carry about 67 times the load. So the elephant stands on thick, straight <b>column legs</b>, and an adult elephant cannot jump.'
				],
				changes: ['− the insects', '+ a mouse, a mouse-shaped giant, an elephant-shaped giant'],
				metrics: { scale: 'about ×67', load: 'about ×67 on mouse-shaped legs' },
				scene: { entities: elephant() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What the law does not say',
				body: [
					'It does not say big animals are impossible. It says they need a <b>different design</b>: thicker bones, straighter legs, or water to hold them up. The blue whale, the largest animal known, lives where water carries most of its weight.',
					'Nor are ants super-strong. Muscle strength depends on its cross-section area, much as ours does; being small gives lots of strength per gram.'
				],
				callout: {
					kind: 'warn',
					text: 'A giant ant would not be a super-ant. Scaled up to human size, the advantage of being small disappears: its legs would buckle and its tubes could not bring in oxygen fast enough.'
				},
				changes: ['− the legs', '+ a whale and an ant', '+ two corrections'],
				metrics: { scale: '?', load: '?' },
				scene: { entities: notSay() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Scale every length by k: areas grow $k^2$ times, volumes and weight $k^3$ times.</li><li>Strength depends on area, so the load on each square centimetre of bone grows k times.</li><li>Big animals cope with relatively thicker bones and straighter legs; elephants stand on columns.</li><li>Insects get oxygen through air tubes, mostly by diffusion, which is thought to help keep them small at today’s oxygen level.</li></ul>'
				],
				changes: ['− the whale and the ant', '+ the cubes and the rules'],
				metrics: { scale: '×k', load: '×k' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A film makes an ant 100 times longer in every direction. Compared with the real ant, how much load does each cm² of its legs carry?',
				choices: [
					{ text: 'The same: it is the same shape' },
					{ text: 'About 100 times as much', correct: true },
					{ text: 'About 10,000 times as much' },
					{ text: 'Less, because bigger legs are stronger' }
				],
				explain:
					'Weight grows 100³ = 1,000,000 times but leg area only 100² = 10,000 times, so the load per cm² grows 100 times.'
			},
			{
				kind: 'choice',
				question:
					'A sculptor copies a small stone statue at 3 times the height, in the same stone. How much heavier is the big statue?',
				choices: [{ text: '3 times' }, { text: '9 times' }, { text: '27 times', correct: true }],
				explain: 'Weight follows volume, which grows as the cube of the length: 3³ = 27.'
			},
			{
				kind: 'choice',
				question: 'Which best explains why no insect today is the size of a dog?',
				choices: [
					{
						text: 'Oxygen reaches its cells through tubes, mostly by diffusion, which is too slow over long distances',
						correct: true
					},
					{ text: 'Insects have lungs that are too small' },
					{ text: 'Insect muscle is weaker than ours' },
					{ text: 'Insects stop growing once they are 1 cm long' }
				],
				explain:
					'Insects breathe through spiracles and tracheae; diffusion takes about four times as long over twice the distance, which, in the leading explanation, limits size at today’s oxygen level.'
			}
		]
	}
};

export default idea;
