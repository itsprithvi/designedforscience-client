import type { Entity } from '@dfs/engine';
import { arc, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/05-force-between-currents.md
 * No physics kit yet: side-view wires are copper rects with teal current
 * arrows; end-on wires are copper counters with a dot (current out of the
 * screen) or a cross (into it), as in generators; wire 1's field is a set of
 * dashed anticlockwise arcs. Stable ids: w1, w2 (end-on wires), bar1, bar2
 * (side view), f1, f2 (force arrows).
 *
 * F/L = μ0 I1 I2 / (2π d) = 2 × 10⁻⁷ I1 I2 / d: 10 A, 10 A, 0.10 m → 2.0 × 10⁻⁴ N/m;
 * busbars 20 000 A, 0.20 m → 400 N/m; 1 A, 1 A, 1 m → 2 × 10⁻⁷ N/m.
 */

type Entities = Record<string, Entity>;
type Sense = 'out' | 'in' | 'none';

/** Force per metre, N/m, for currents in amps and a gap in metres. */
const perMetre = (i1: number, i2: number, d: number) => (2e-7 * i1 * i2) / d;

/** "$2.0 \times 10^{-4}$ N/m" (two significant figures); "0 N/m" for none. */
function sci(x: number, unit = 'N/m'): string {
	if (Math.abs(x) < 1e-15) return `0 ${unit}`;
	let exp = Math.floor(Math.log10(x));
	let mant = (x / 10 ** exp).toFixed(1);
	if (mant === '10.0') {
		exp += 1;
		mant = '1.0';
	}
	return `$${mant} \\times 10^{${exp}}$ ${unit}`;
}

// ── pieces ──────────────────────────────────────────────────────────────────

/** A wire seen end-on: copper disc with a dot (out of the screen), a cross (into it) or nothing. */
function wire(id: string, x: number, y: number, sense: Sense, r = 18): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.28, tone: 'ink' });
	else if (sense === 'in') {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 3 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 3 });
	}
	return out;
}

const force = (x1: number, y1: number, x2: number, y2: number, lab?: string) =>
	segment(x1, y1, x2, y2, {
		arrow: 'end',
		tone: 'error',
		width: 3,
		...(lab ? { label: lab } : {})
	});

const gapArrow = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { arrow: 'both', tone: 'muted', width: 2 });

// ── side view (steps 1, 2, 6) ───────────────────────────────────────────────
interface Side {
	x0: number;
	x1: number;
	amps: string;
	gap: string;
	/** Wire 2's current flows to the left. */
	back?: boolean;
	/** Force arrows: 'q' = "F = ?", 'in' = attract, 'out' = repel, 'none'. */
	F: 'q' | 'in' | 'out' | 'none';
}

function sideView(o: Side): Entities {
	const mid = (o.x0 + o.x1) / 2;
	const fx = o.x1 - 50;
	const out: Entities = {
		bar1: rect(o.x0, 140, o.x1 - o.x0, 16, { tone: 'accent', fill: 0.6, width: 2 }),
		bar2: rect(o.x0, 290, o.x1 - o.x0, 16, { tone: 'accent', fill: 0.6, width: 2 }),
		name1: text(o.x0, 96, 'wire 1', { size: 16, anchor: 'start' }),
		name2: text(o.x0, 354, 'wire 2', { size: 16, anchor: 'start' }),
		cur1: segment(mid - 60, 118, mid + 60, 118, { arrow: 'end', tone: 'teal', width: 3 }),
		cur1L: text(mid, 96, o.amps, { size: 16, tone: 'teal' }),
		cur2: o.back
			? segment(mid + 60, 330, mid - 60, 330, { arrow: 'end', tone: 'teal', width: 3 })
			: segment(mid - 60, 330, mid + 60, 330, { arrow: 'end', tone: 'teal', width: 3 }),
		cur2L: text(mid, 354, o.amps, { size: 16, tone: 'teal' }),
		gap: gapArrow(o.x1 + 30, 160, o.x1 + 30, 286),
		gapL: text(o.x1 + 40, 223, o.gap, { size: 16, anchor: 'start' })
	};
	if (o.F === 'q') out.fQ = text(mid, 223, 'F = ?', { size: 20, tone: 'unknown' });
	if (o.F === 'in') {
		out.f1 = force(fx, 160, fx, 205, '$F$');
		out.f2 = force(fx, 286, fx, 241, '$F$');
	}
	if (o.F === 'out') {
		out.f1 = force(fx, 136, fx, 80, '$F$');
		out.f2 = force(fx, 310, fx, 366, '$F$');
	}
	return out;
}

const STEP1: Side = { x0: 140, x1: 680, amps: '10 A', gap: '10 cm', F: 'q' };

// ── end-on view (steps 3, 4, 8) ─────────────────────────────────────────────
const W1 = { x: 220, y: 240 };
const W2 = { x: 380, y: 240 };

/** Wire 1's field: dashed circles, anticlockwise (current out of the screen). */
function fieldCircles(): Entities {
	const out: Entities = {};
	[55, 110, 160].forEach((r, i) => {
		const o = { dashed: true, arrow: true, tone: 'blue' as const };
		out[`c${i}a`] = arc(W1.x, W1.y, r, 35, 145, o);
		out[`c${i}b`] = arc(W1.x, W1.y, r, 215, 325, o);
	});
	return out;
}

function endOn(sense2: Sense, withB = true): Entities {
	return {
		...fieldCircles(),
		...wire('w1', W1.x, W1.y, 'out'),
		...wire('w2', W2.x, W2.y, sense2),
		w1L: text(150, 240, 'wire 1', { size: 16, anchor: 'end' }),
		w2L: text(W2.x, 284, 'wire 2', { size: 16 }),
		...(withB
			? {
					b1: segment(W2.x, 220, W2.x, 172, {
						arrow: 'end',
						tone: 'blue',
						width: 3,
						label: '$B_1$'
					})
				}
			: {})
	};
}

type Mode = 'same' | 'opposite' | 'off';

function flipScene(mode: Mode): Entities {
	const sense: Sense = mode === 'same' ? 'out' : mode === 'opposite' ? 'in' : 'none';
	const out: Entities = { ...endOn(sense) };
	if (mode === 'same') {
		out.f1 = force(238, 240, 278, 240, '$F$');
		out.f2 = force(362, 240, 322, 240, '$F$');
	} else if (mode === 'opposite') {
		out.f1 = force(202, 240, 162, 240, '$F$');
		out.f2 = force(398, 240, 438, 240, '$F$');
	}
	const each = `${sci(perMetre(10, 10, 0.1))} on each`;
	const notes: [string, 'ink' | 'result' | 'error' | 'muted'][] =
		mode === 'same'
			? [
					['same direction', 'ink'],
					['attract', 'result'],
					[each, 'ink']
				]
			: mode === 'opposite'
				? [
						['opposite directions', 'ink'],
						['repel', 'error'],
						[each, 'ink']
					]
				: [
						['no current in wire 2', 'ink'],
						['no force', 'muted'],
						['the field is still there', 'ink']
					];
	notes.forEach(([t, tone], i) => {
		out[`n${i}`] = text(625, 170 + 44 * i, t, { size: i === 1 ? 22 : 17, tone });
	});
	return out;
}

const FLIP_METRICS: Record<Mode, Record<string, string>> = {
	same: { I1: '10 A', I2: '10 A', d: '10 cm', F: sci(perMetre(10, 10, 0.1)) },
	opposite: { I1: '10 A', I2: '10 A, reversed', d: '10 cm', F: sci(perMetre(10, 10, 0.1)) },
	off: { I1: '10 A', I2: '0 A', d: '10 cm', F: sci(0) }
};

// ── step 5: gap and current ─────────────────────────────────────────────────
const F_MAX = 4e-4;

function sliders(i2: number, dcm: number) {
	const F = perMetre(10, i2, dcm / 100);
	const x2 = 100 + 12 * dcm;
	const L = (34 * F) / F_MAX;
	const bar = (240 * F) / F_MAX;
	const entities: Entities = {
		...wire('w1', 100, 240, 'out'),
		...wire('w2', x2, 240, i2 > 0 ? 'out' : 'none'),
		w1I: text(100, 200, '10 A', { size: 16, tone: 'teal' }),
		w2I: text(x2, 200, `$I_2 = ${i2}$ A`, { size: 16, tone: 'teal' }),
		gap: gapArrow(100, 300, x2, 300),
		gapL: text((100 + x2) / 2, 324, `$d = ${dcm}$ cm`, { size: 16 }),
		work: panel(
			500,
			50,
			280,
			[
				`$I_1 = 10$ A, $I_2 = ${i2}$ A`,
				`$d = ${dcm}$ cm`,
				`On wire 1: ${sci(F)}`,
				`On wire 2: ${sci(F)}`
			],
			{ title: 'Force on each metre', highlight: 3, size: 16 }
		),
		bar1L: text(500, 290, 'on wire 1', { size: 15, anchor: 'start' }),
		fb1: rect(500, 304, Math.max(bar, 0.01), 18, { tone: 'error', fill: 0.6, width: 1.5 }),
		bar2L: text(500, 350, 'on wire 2', { size: 15, anchor: 'start' }),
		fb2: rect(500, 364, Math.max(bar, 0.01), 18, { tone: 'error', fill: 0.6, width: 1.5 })
	};
	if (L > 3) {
		entities.f1 = force(118, 240, 118 + L, 240);
		entities.f2 = force(x2 - 18, 240, x2 - 18 - L, 240);
	}
	return {
		scene: { entities },
		metrics: { I1: '10 A', I2: `${i2} A`, d: `${dcm} cm`, F: sci(F) }
	};
}

// ── step 6: busbars ─────────────────────────────────────────────────────────
function busbars(revealed: boolean) {
	return {
		scene: {
			entities: {
				...sideView({
					x0: 60,
					x1: 400,
					amps: '20 000 A',
					gap: '20 cm',
					back: true,
					F: revealed ? 'out' : 'none'
				}),
				work: panel(
					500,
					80,
					280,
					revealed
						? [
								'$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$',
								'$= \\dfrac{(2 \\times 10^{-7})(20\\,000)(20\\,000)}{0.20}$',
								'$= 400$ N/m, apart'
							]
						: ['$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$', '$\\dfrac{F}{L} = ?$'],
					{ title: 'Find F / L', highlight: revealed ? 2 : 1, size: 16 }
				)
			}
		},
		metrics: {
			I1: '20 000 A',
			I2: '20 000 A',
			d: '20 cm',
			F: revealed ? '400 N/m' : '?'
		}
	};
}

// ── step 7: one amp, one metre ──────────────────────────────────────────────
function ampere(): Entities {
	return {
		...wire('w1', 150, 240, 'out'),
		...wire('w2', 450, 240, 'out'),
		w1I: text(150, 200, '1 A', { size: 16, tone: 'teal' }),
		w2I: text(450, 200, '1 A', { size: 16, tone: 'teal' }),
		f1: force(168, 240, 190, 240),
		f2: force(432, 240, 410, 240),
		gap: gapArrow(150, 300, 450, 300),
		gapL: text(300, 324, '1 m', { size: 16 }),
		a1: text(640, 190, 'force on each metre:', { size: 17 }),
		a2: text(640, 228, '$2 \\times 10^{-7}$ N', { size: 22, tone: 'result' }),
		a3: text(640, 272, 'old definition of 1 A', { size: 16, tone: 'muted' })
	};
}

const M_DEFAULT = FLIP_METRICS.same;
const M_Q = { ...M_DEFAULT, F: '?' };

const lesson: LessonInput = {
	id: 'force-between-currents',
	title: 'Why two wires attract',
	summary:
		'Two wires carrying current pull on each other, though neither is charged. Find out why, which way, how hard, and how this once defined the ampere.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['field-of-a-current'],
	metrics: [
		{ key: 'I1', label: 'Current 1' },
		{ key: 'I2', label: 'Current 2' },
		{ key: 'd', label: 'Gap' },
		{ key: 'F', label: 'Force/m' }
	],
	goals: [
		{
			text: 'Explain the force between two currents: one wire’s field pushes on the other wire’s current',
			step: 3
		},
		{
			text: 'Say that currents in the same direction attract and currents in opposite directions repel',
			step: 4
		},
		{ text: 'Calculate the force per metre with $F/L = \\mu_0 I_1 I_2 / (2\\pi d)$', step: 6 }
	],
	steps: [
		{
			short: 'Two busbars',
			chapter: 'problem',
			title: 'Do two currents push or pull?',
			body: [
				'Two long, straight wires lie side by side, 10 cm apart. Each carries a current of 10 A, and both currents flow the same way.',
				'Neither wire is charged: each has as many electrons as protons. But every current makes a magnetic field around it. <b>Does one wire push or pull on the other?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Our model: the wires are long and straight, and far longer than the gap between them. We look at the force on each metre of wire.'
			},
			changes: ['+ two parallel wires', '+ currents in the same direction'],
			metrics: M_Q,
			scene: { entities: sideView(STEP1) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Push apart, pull together, or nothing?',
			body: ['Both currents flow to the right. What happens to the two wires?'],
			revealBody: [
				'They <b>pull together</b>. Each wire is pulled towards the other, though neither one is charged.',
				'The pull is small here, but real. With the huge currents of a short circuit, it is strong enough to bend thick copper bars.'
			],
			changes: ['~ (after you answer) force arrows pointing towards each other'],
			metrics: M_Q,
			predict: {
				question: 'Two parallel currents flowing the same way…',
				choices: [
					{
						text: 'push the wires apart, like two equal charges',
						hint: 'Currents are not charges sitting still. Think about the field one current makes where the other wire is.'
					},
					{ text: 'pull the wires together', correct: true },
					{
						text: 'do nothing: the wires carry no charge',
						hint: 'The wires are not charged, but each current makes a magnetic field, and a field pushes on a current.'
					}
				]
			},
			scene: { entities: sideView(STEP1) },
			live: ({ revealed }) => ({
				scene: { entities: sideView({ ...STEP1, F: revealed === true ? 'in' : 'q' }) }
			})
		},
		{
			short: 'Field meets current',
			chapter: 'derive',
			title: 'Wire 1’s field pushes on wire 2',
			body: [
				'Turn the wires to point out of the screen. Wire 1’s current makes circles of field around it. At wire 2, 10 cm away, that field points <b>up</b>, and its size is $B_1 = \\mu_0 I_1 / (2\\pi d) = 2.0 \\times 10^{-5}$ T.',
				'Wire 2 carries a current across this field, so it feels the motor-effect push $F = BIL$. By the left-hand rule the push points <b>towards wire 1</b>, and on each metre it is $2.0 \\times 10^{-5} \\times 10 \\times 1 = 2.0 \\times 10^{-4}$ N.',
				'Put the two steps together: <b>$F/L = \\mu_0 I_1 I_2 / (2\\pi d)$</b>, the force on each metre of wire.'
			],
			callout: {
				kind: 'tip',
				text: '$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A, so $\\mu_0 / 2\\pi$ is $2 \\times 10^{-7}$ T m/A. Then $F/L = 2 \\times 10^{-7} \\times I_1 I_2 / d$ is quick to use.'
			},
			changes: [
				'~ wires turned to point out of the screen',
				'+ wire 1’s field circles',
				'+ the force worked out'
			],
			metrics: M_DEFAULT,
			scene: {
				entities: {
					...endOn('out'),
					f2: force(362, 240, 300, 240, '$F$'),
					work: panel(
						450,
						80,
						330,
						[
							'$B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d} = \\dfrac{(2 \\times 10^{-7})(10)}{0.10}$',
							'$B_1 = 2.0 \\times 10^{-5}$ T',
							'$F = B_1 I_2 L = (2.0 \\times 10^{-5})(10)(1)$',
							'$F = 2.0 \\times 10^{-4}$ N',
							'$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$'
						],
						{ title: 'Force on 1 m of wire 2', highlight: 3, size: 16 }
					)
				}
			}
		},
		{
			short: 'Same or opposite',
			chapter: 'explore',
			title: 'Flip one current',
			body: [
				'Flip the current in wire 2. Same direction: the wires <b>attract</b>. Opposite directions: they <b>repel</b>, with the same size of force.',
				'Switch wire 2 off. Wire 1’s field is still there, but with no current in wire 2 there is nothing for it to push on. And wire 2 now makes no field, so wire 1 feels nothing either.'
			],
			callout: {
				kind: 'warn',
				text: 'This is the opposite of charges. Like charges repel, but like (same-direction) currents attract. Don’t carry the charge rule over to currents.'
			},
			changes: [
				'− panel',
				'+ switch: same way, opposite way, wire 2 off',
				'+ force arrows on both wires'
			],
			metrics: FLIP_METRICS.same,
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Current in wire 2',
				value: 'same',
				options: [
					{ value: 'same', label: 'Same way' },
					{ value: 'opposite', label: 'Opposite way' },
					{ value: 'off', label: 'Wire 2 off' }
				]
			},
			scene: { entities: flipScene('same') },
			live: (v) => {
				const m = String(v.mode);
				const mode: Mode = m === 'opposite' || m === 'off' ? m : 'same';
				return { scene: { entities: flipScene(mode) }, metrics: FLIP_METRICS[mode] };
			}
		},
		{
			short: 'Gap and current',
			chapter: 'explore',
			title: 'Who pulls harder?',
			body: [
				'Wire 1 keeps 10 A. Change the current in wire 2 and the gap.',
				'Give wire 2 twice the current of wire 1. The forces on the two wires stay <b>equal</b>: the bars always match. Double the gap and the force <b>halves</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Newton’s third law: the push of wire 1 on wire 2 is equal and opposite to the push of wire 2 on wire 1. $I_1 I_2$ is the same number whichever wire you start from.'
			},
			changes: ['− field circles', '+ current and gap sliders', '+ force bars for both wires'],
			metrics: sliders(10, 10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'i2', label: 'Current in wire 2 (A)', min: 0, max: 20, step: 5, value: 10 },
					{ key: 'd', label: 'Gap (cm)', min: 10, max: 30, step: 5, value: 10 }
				]
			},
			scene: sliders(10, 10).scene,
			live: (v) => sliders(Number(v.i2), Number(v.d))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Busbars in a short circuit',
			body: [
				'In a short circuit, 20 000 A flows out along one busbar and back along the other, 20 cm away. What is the force on each metre of busbar?'
			],
			revealBody: [
				'$F/L = 2 \\times 10^{-7} \\times 20\\,000 \\times 20\\,000 \\div 0.20 = 400$ N on every metre, about the weight of a 41 kg sack, pushing the bars <b>apart</b> because the currents are opposite.'
			],
			changes: [
				'− sliders',
				'+ busbars with opposite currents',
				'~ (after you answer) the working fills in'
			],
			metrics: busbars(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'F / L = … N/m',
				answer: 400,
				tolerance: 2,
				hints: [
					{ values: [0.02], text: 'Both currents count: multiply by 20 000 twice.' },
					{
						values: [2513, 2500],
						text: 'You left out the $2\\pi$. Use $\\mu_0 / 2\\pi = 2 \\times 10^{-7}$.'
					},
					{ values: [4000], text: 'Check the gap: 20 cm is 0.20 m.' }
				],
				otherHint: 'Work out $2 \\times 10^{-7} \\times 20\\,000 \\times 20\\,000 \\div 0.20$.'
			},
			scene: busbars(false).scene,
			live: ({ revealed }) => busbars(revealed === true)
		},
		{
			short: 'One amp, one metre',
			chapter: 'insight',
			title: 'How this once defined the ampere',
			body: [
				'Two wires 1 m apart, each carrying 1 A: $F/L = 2 \\times 10^{-7} \\times 1 \\times 1 \\div 1 = 2 \\times 10^{-7}$ N on every metre.',
				'For decades this was <b>the definition of the ampere</b>: the current that gives exactly this force. That is why $\\mu_0$ came out as exactly $4\\pi \\times 10^{-7}$ T m/A. Since 2019 the ampere has been defined by the charge of an electron, and $\\mu_0$ is still very nearly that value.'
			],
			callout: {
				kind: 'insight',
				text: 'The turns of a coil all carry current the same way, so they pull on each other. A coil with a big current squeezes itself, which is why large electromagnets are clamped so tightly.'
			},
			changes: ['− busbar problem', '+ two wires 1 m apart, 1 A each'],
			metrics: { I1: '1 A', I2: '1 A', d: '1 m', F: '$2 \\times 10^{-7}$ N/m' },
			scene: { entities: ampere() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each current makes a magnetic field, and the other current feels a push in it. Neither wire needs to be charged.</li><li>Currents in the <b>same direction attract</b>; currents in <b>opposite directions repel</b>.</li><li>Size: <b>$F/L = \\mu_0 I_1 I_2 / (2\\pi d)$</b>, with $\\mu_0 / 2\\pi = 2 \\times 10^{-7}$ T m/A.</li><li>Both wires feel the same size of force (Newton’s third law), whatever their currents.</li><li>Double the gap and the force halves.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why does a magnet grab iron, gently push water away, and barely notice aluminium? The answer is tiny currents inside atoms.'
			},
			changes: ['− 1 m picture', '+ recap card'],
			metrics: M_DEFAULT,
			scene: {
				entities: {
					...endOn('out', false),
					f1: force(238, 240, 278, 240),
					f2: force(362, 240, 322, 240),
					rules: panel(
						440,
						70,
						340,
						[
							'One current’s field pushes the other',
							'Same direction: attract',
							'Opposite directions: repel',
							'$F/L = \\mu_0 I_1 I_2 / (2\\pi d)$',
							'Equal forces on both wires'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Two long parallel wires 4.0 cm apart carry 5.0 A and 8.0 A. Force per metre on each, in units of $10^{-4}$ N/m?',
			answer: 2.0,
			tolerance: 0.05,
			unit: '× 10⁻⁴ N/m',
			explain:
				'$F/L = 2 \\times 10^{-7} \\times \\dfrac{5.0 \\times 8.0}{0.040} = 2.0 \\times 10^{-4}$ N/m.'
		},
		{
			kind: 'choice',
			question:
				'Wire A carries 10 A and wire B carries 2 A, side by side. Compared with the force on A, the force on B is…',
			choices: [
				{ text: '5 times smaller' },
				{ text: '5 times bigger' },
				{ text: 'the same size', correct: true },
				{ text: 'zero, since B’s current is small' }
			],
			explain:
				'$F/L$ has $I_1 I_2$, the same product for both. Newton’s third law: equal and opposite forces.'
		},
		{
			kind: 'choice',
			question: 'The two wires of a mains flex carry current in opposite directions. The wires…',
			choices: [
				{ text: 'attract each other' },
				{ text: 'push each other apart', correct: true },
				{ text: 'feel no force, as they are not charged' },
				{ text: 'twist round each other' }
			],
			explain: 'Currents in opposite directions repel; currents in the same direction attract.'
		}
	]
};

export default lesson;
