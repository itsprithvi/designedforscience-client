import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/06-magnetic-materials.md
 * No physics kit yet: a sample's atoms are a 4 × 4 grid of small arrows
 * (atomic magnets) in a rect, domains are patches of same-way arrows split by
 * dashed walls, the coil is a row of polygon ellipses as in generators, and a
 * bar magnet is two rects. Stable ids: per-box arrows <box>_<i>_<j>, coil
 * loops loop<i>, core, field lines fl<i>, magnet halves magN / magS, nail.
 *
 * B = μr B0 with μr = 1 + χ and B0 = 0.50 mT: water (χ = −9.0 × 10⁻⁶) → 0.4999955 mT;
 * aluminium (χ = +2.2 × 10⁻⁵) → 0.500011 mT; soft iron (μr = 2000) → 1.0 T.
 * Step 7: 1500 × 0.40 mT = 600 mT = 0.60 T. Iron's Curie temperature: 770 °C.
 */

type Entities = Record<string, Entity>;

/** Fixed jumble in −1…1 for the 16 atoms of a box. */
const JUMBLE = [
	0.62, -0.35, 0.91, -0.78, 0.14, -0.97, 0.47, 0.83, -0.56, 0.28, -0.12, 0.71, -0.88, 0.39, -0.66,
	0.05
];

/**
 * A 4 × 4 box of atomic magnets. `dir(i, j)` gives each arrow's angle in
 * degrees (0 = right, 90 = up), or null for a plain dot. `walls` draws dashed
 * domain walls through the middle.
 */
function atoms(
	id: string,
	x0: number,
	y0: number,
	w: number,
	h: number,
	dir: (i: number, j: number, k: number) => number | null,
	o: { len?: number; tone?: Tone; walls?: boolean; title?: string } = {}
): Entities {
	const len = o.len ?? 30;
	const out: Entities = {
		[`${id}Box`]: rect(x0, y0, w, h, { tone: 'muted', fill: 0.05, width: 2 }),
		[`${id}W1`]: segment(x0 + w / 2, y0 + 6, x0 + w / 2, y0 + h - 6, {
			dashed: true,
			tone: 'muted',
			width: 2,
			alpha: o.walls ? 1 : 0
		}),
		[`${id}W2`]: segment(x0 + 6, y0 + h / 2, x0 + w - 6, y0 + h / 2, {
			dashed: true,
			tone: 'muted',
			width: 2,
			alpha: o.walls ? 1 : 0
		})
	};
	if (o.title) out[`${id}T`] = text(x0 + w / 2, y0 - 20, o.title, { size: 17 });
	for (let i = 0; i < 4; i++)
		for (let j = 0; j < 4; j++) {
			const cx = x0 + (w * (i + 0.5)) / 4;
			const cy = y0 + (h * (j + 0.5)) / 4;
			const a = dir(i, j, i * 4 + j);
			const key = `${id}_${i}_${j}`;
			if (a === null) {
				out[key] = counter(cx, cy, { r: 4, tone: 'muted' });
				continue;
			}
			const r = (a * Math.PI) / 180;
			const dx = (len / 2) * Math.cos(r);
			const dy = (-len / 2) * Math.sin(r);
			out[key] = segment(cx - dx, cy - dy, cx + dx, cy + dy, {
				arrow: 'end',
				width: 2.5,
				tone: o.tone ?? 'error'
			});
		}
	return out;
}

/** Four domains: up, right (top row), left, down (bottom row). */
const domains = (i: number, j: number) => (j < 2 ? (i < 2 ? 90 : 0) : i < 2 ? 180 : 270);

// ── step 1: the MRI ─────────────────────────────────────────────────────────
function mri(): Entities {
	return {
		ringO: circle(600, 225, 140, { tone: 'muted' }),
		ringI: circle(600, 225, 70, { tone: 'muted' }),
		ringF: text(600, 225, '1.5 T', { size: 22, tone: 'blue' }),
		ringL: text(600, 395, 'MRI magnet', { size: 17 }),
		steel: rect(60, 100, 70, 40, { tone: 'muted', fill: 0.5, width: 2 }),
		steelL: text(95, 80, 'steel trolley', { size: 16 }),
		steelF: segment(145, 120, 330, 120, {
			arrow: 'end',
			tone: 'error',
			width: 4,
			label: 'pulled hard'
		}),
		alu: rect(60, 210, 70, 40, { tone: 'blue', fill: 0.15, width: 2 }),
		aluL: text(95, 190, 'aluminium chair', { size: 16 }),
		aluQ: text(240, 230, '?', { size: 28, tone: 'unknown' }),
		you: counter(95, 335, { r: 30, style: 'person' }),
		youL: text(95, 395, 'you (mostly water)', { size: 16 }),
		youQ: text(240, 335, '?', { size: 28, tone: 'unknown' })
	};
}

// ── step 2: the grape ───────────────────────────────────────────────────────
function barMagnet(x0: number, y0: number, w: number, h: number): Entities {
	return {
		magS: rect(x0, y0, w / 2, h, { tone: 'blue', fill: 0.6, width: 2 }),
		magST: text(x0 + w / 4, y0 + h / 2, 'S', { size: 20 }),
		magN: rect(x0 + w / 2, y0, w / 2, h, { tone: 'error', fill: 0.6, width: 2 }),
		magNT: text(x0 + (3 * w) / 4, y0 + h / 2, 'N', { size: 20 })
	};
}

function grapeScene(revealed: boolean): Entities {
	const gx = revealed ? 476 : 460;
	const out: Entities = {
		...barMagnet(120, 205, 240, 40),
		support: segment(400, 60, 520, 60, { width: 4 }),
		thread: segment(460, 60, gx, 199, { width: 1.5, tone: 'muted' }),
		grape: counter(gx, 225, { r: 26, style: 'grapes' })
	};
	if (revealed) {
		out.push = segment(530, 225, 610, 225, {
			arrow: 'end',
			tone: 'error',
			width: 3,
			label: 'pushed away'
		});
		out.gentle = text(570, 260, '(very gently)', { size: 16, tone: 'muted' });
	} else out.q = text(530, 225, '?', { size: 28, tone: 'unknown' });
	return out;
}

// ── step 3: atoms in a field ────────────────────────────────────────────────
const BOX = { y: 100, w: 220, h: 240, xs: [30, 290, 550] };

function atomScene(on: boolean): Entities {
	const [xw, xa, xi] = BOX.xs as [number, number, number];
	const under = on
		? ['weak magnets against B', 'a few line up with B', 'domains line up with B']
		: ['pairs cancel', 'tiny magnets, jumbled', 'domains cancel out'];
	const pulls = ['pushed away, weakly', 'pulled, weakly', 'pulled, strongly'];
	const out: Entities = {
		...atoms('wat', xw, BOX.y, BOX.w, BOX.h, () => (on ? 180 : null), {
			len: 16,
			tone: 'blue',
			title: 'water (dia-)'
		}),
		...atoms('alu', xa, BOX.y, BOX.w, BOX.h, (_i, _j, k) => JUMBLE[k]! * (on ? 50 : 180), {
			title: 'aluminium (para-)'
		}),
		...atoms('iron', xi, BOX.y, BOX.w, BOX.h, (i, j) => (on ? 0 : domains(i, j)), {
			walls: !on,
			title: 'iron (ferro-)'
		}),
		bArr: segment(300, 40, 500, 40, {
			arrow: 'end',
			tone: 'blue',
			width: 3,
			alpha: on ? 1 : 0
		}),
		bArrL: text(520, 40, '$B$', { size: 18, tone: 'blue', anchor: 'start', alpha: on ? 1 : 0 }),
		bOff: text(400, 40, 'no field', { size: 17, tone: 'muted', alpha: on ? 0 : 1 })
	};
	BOX.xs.forEach((x, i) => {
		out[`u${i}`] = text(x + BOX.w / 2, 370, under[i]!, { size: 15 });
		if (on)
			out[`p${i}`] = text(x + BOX.w / 2, 405, pulls[i]!, {
				size: 15,
				tone: i === 0 ? 'error' : 'result'
			});
	});
	return out;
}

// ── steps 4, 7, 8: a coil with a core ───────────────────────────────────────
type Core = 'empty' | 'water' | 'aluminium' | 'iron';

function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

const CORE_TONE: Record<Core, Tone> = {
	empty: 'muted',
	water: 'blue',
	aluminium: 'teal',
	iron: 'ink'
};

function coil(core: Core, top: string, bottom: string): Entities {
	const out: Entities = {
		core: rect(70, 195, 280, 60, {
			tone: CORE_TONE[core],
			fill: core === 'empty' ? 0 : core === 'iron' ? 0.35 : 0.2,
			width: 2,
			alpha: core === 'empty' ? 0 : 1
		}),
		coilTop: text(210, 120, top, { size: 16 }),
		coilBot: text(210, 330, bottom, { size: 16 })
	};
	for (let i = 0; i < 8; i++)
		out[`loop${i}`] = polygon(ellipse(80 + (260 * (i + 0.5)) / 8, 225, 10, 70), {
			tone: 'accent',
			fill: 0,
			width: 2.5
		});
	const ys = core === 'iron' ? [198, 207, 216, 225, 234, 243, 252] : [205, 225, 245];
	for (let i = 0; i < 7; i++) {
		const y = ys[i] ?? 225;
		out[`fl${i}`] = segment(40, y, 380, y, {
			arrow: 'end',
			tone: 'blue',
			width: 1.5,
			alpha: i < ys.length ? 0.8 : 0
		});
	}
	return out;
}

interface CoreInfo {
	name: string;
	mu: string;
	B: string;
	metrics: Record<string, string>;
}
const CORES: Record<Core, CoreInfo> = {
	empty: {
		name: 'none',
		mu: '$\\mu_r = 1$',
		B: '$B = 0.50$ mT',
		metrics: { mat: 'none (empty coil)', kind: '—', chi: '0', pull: '—' }
	},
	water: {
		name: 'water',
		mu: '$\\mu_r = 1 + \\chi = 0.999991$',
		B: '$B = \\mu_r B_0 = 0.4999955$ mT',
		metrics: {
			mat: 'water',
			kind: 'diamagnetic',
			chi: '$-9.0 \\times 10^{-6}$',
			pull: 'pushed away, weakly'
		}
	},
	aluminium: {
		name: 'aluminium',
		mu: '$\\mu_r = 1 + \\chi = 1.000022$',
		B: '$B = \\mu_r B_0 = 0.500011$ mT',
		metrics: {
			mat: 'aluminium',
			kind: 'paramagnetic',
			chi: '$+2.2 \\times 10^{-5}$',
			pull: 'pulled, weakly'
		}
	},
	iron: {
		name: 'soft iron',
		mu: '$\\mu_r = 1 + \\chi = 2000$',
		B: '$B = \\mu_r B_0 = 1.0$ T',
		metrics: { mat: 'soft iron', kind: 'ferromagnetic', chi: '1999', pull: 'pulled, strongly' }
	}
};

function coreScene(core: Core) {
	const c = CORES[core];
	return {
		scene: {
			entities: {
				...coil(core, 'coil alone: $B_0 = 0.50$ mT', `core: ${c.name}`),
				work: panel(430, 110, 350, ['Coil alone: $B_0 = 0.50$ mT', `Core: ${c.name}`, c.mu, c.B], {
					title: 'Field inside the core',
					highlight: 3,
					size: 17
				})
			}
		},
		metrics: c.metrics
	};
}

// ── step 5: heat the nail ───────────────────────────────────────────────────
const TEMPS = [20, 300, 600, 770, 900];
const WOBBLE: Record<number, number> = { 20: 8, 300: 22, 600: 45 };
const STATE: Record<number, string> = {
	20: 'locked in line',
	300: 'wobbling',
	600: 'wobbling hard'
};

function heatScene(T: number) {
	const hot = T >= 770;
	const spread = hot ? 180 : (WOBBLE[T] ?? 8);
	const nailTone: Tone = T >= 770 ? 'accent' : T >= 600 ? 'error' : 'muted';
	const entities: Entities = {
		...barMagnet(80, 90, 240, 40),
		magL: text(200, 66, 'magnet', { size: 16 }),
		table: segment(40, 396, 400, 396, { width: 3, tone: 'muted' }),
		nail: hot
			? rect(190, 384, 110, 12, { tone: nailTone, fill: 0.6, width: 2 })
			: rect(254, 130, 12, 110, { tone: nailTone, fill: 0.6, width: 2 }),
		nailL: hot
			? text(245, 360, `nail at ${T} °C: it drops`, { size: 16 })
			: text(290, 190, `nail at ${T} °C`, { size: 16, anchor: 'start' }),
		...atoms('hot', 440, 100, 320, 240, (_i, _j, k) => JUMBLE[k]! * spread, {
			len: 40,
			title: 'iron’s tiny magnets'
		}),
		hotU: text(600, 370, hot ? 'no order left' : (STATE[T] ?? ''), { size: 16 })
	};
	return {
		scene: { entities },
		metrics: hot
			? { mat: `iron at ${T} °C`, kind: 'paramagnetic', chi: 'small', pull: 'very weak' }
			: {
					mat: `iron at ${T} °C`,
					kind: 'ferromagnetic',
					chi: 'thousands',
					pull: T >= 600 ? 'weaker' : 'strong'
				}
	};
}

// ── step 6: soft iron or steel ──────────────────────────────────────────────
function offScene(): Entities {
	return {
		head: text(400, 50, 'current switched off', { size: 18 }),
		...atoms('soft', 60, 110, 300, 220, domains, { walls: true, len: 34, title: 'soft iron' }),
		...atoms('steel', 440, 110, 300, 220, () => 0, { len: 34, title: 'steel' }),
		s1: text(210, 360, 'domains jumble again', { size: 16 }),
		s2: text(210, 390, 'not a magnet now', { size: 16, tone: 'muted' }),
		t1: text(590, 360, 'domains stay in line', { size: 16 }),
		t2: text(590, 390, 'a permanent magnet', { size: 16, tone: 'result' })
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function ironProblem(revealed: boolean): Entities {
	return {
		...coil('iron', 'coil alone: $B_0 = 0.40$ mT', 'core: $\\mu_r = 1500$'),
		work: panel(
			450,
			120,
			300,
			revealed
				? ['$B = \\mu_r B_0$', '$B = 1500 \\times 0.40$ mT', '$B = 600$ mT $= 0.60$ T']
				: ['$B = \\mu_r B_0$', '$B = ?$'],
			{ title: 'Find B', highlight: revealed ? 2 : 1, size: 18 }
		)
	};
}

const M_IRON = CORES.iron.metrics;

const lesson: LessonInput = {
	id: 'magnetic-materials',
	title: 'Dia-, para- and ferromagnetism',
	summary:
		'An MRI magnet can yank a steel trolley across the room, yet you lie inside it and feel nothing. Find out how every material answers a magnetic field, and why iron shouts while water whispers.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['magnets-and-fields', 'field-of-a-current'],
	metrics: [
		{ key: 'mat', label: 'Material' },
		{ key: 'kind', label: 'Type' },
		{ key: 'chi', label: 'χ' },
		{ key: 'pull', label: 'Pull' }
	],
	goals: [
		{
			text: 'Say that every material responds to a magnetic field: diamagnets are weakly pushed away, paramagnets weakly pulled, ferromagnets strongly pulled',
			step: 3
		},
		{
			text: 'Use $\\mu_r = 1 + \\chi$ and $B = \\mu_r B_0$ to find the field inside a material',
			step: 7
		},
		{
			text: 'Explain domains, the Curie temperature, and the difference between soft iron and steel',
			step: 6
		}
	],
	steps: [
		{
			short: 'Inside an MRI',
			chapter: 'problem',
			title: 'Why does the magnet grab steel but not you?',
			body: [
				'An MRI scanner holds a 1.5 T magnet, about 30 000 times stronger than Earth’s field. A steel trolley left near it is <b>dragged in hard</b>, so steel is kept out of the room.',
				'Yet a patient lies right inside the magnet and feels nothing. You are mostly water. <b>Does the field do anything at all to water, or to aluminium?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The field from a coil is made by moving charges. Inside every atom, electrons move too. That is where the answer starts.'
			},
			changes: ['+ MRI magnet', '+ steel, aluminium and a person'],
			metrics: { mat: 'water (you)', kind: '?', chi: '?', pull: '?' },
			scene: { entities: mri() }
		},
		{
			short: 'A grape and a magnet',
			chapter: 'predict',
			title: 'What does a magnet do to a grape?',
			body: [
				'A grape is mostly water. Hang one on a thread and bring the N pole of a strong magnet close. What happens?'
			],
			revealBody: [
				'The grape is <b>pushed away</b>, very gently. Water is <b>diamagnetic</b>: it is weakly repelled by either pole.',
				'Copper, gold and carbon do the same. Aluminium does the opposite: it is pulled, just as weakly. That makes it <b>paramagnetic</b>.'
			],
			changes: [
				'− MRI',
				'+ magnet and hanging grape',
				'~ (after you answer) the grape is pushed away'
			],
			metrics: { mat: 'water (grape)', kind: '?', chi: '?', pull: '?' },
			predict: {
				question: 'Bring the N pole of a strong magnet close to a hanging grape. The grape…',
				choices: [
					{
						text: 'is pulled in hard, like iron',
						hint: 'Iron is special. A grape is mostly water, and water is not grabbed like iron.'
					},
					{
						text: 'feels nothing: grapes aren’t magnetic',
						hint: 'Every material answers a magnetic field a little. A strong magnet makes it show.'
					},
					{ text: 'is pushed away, very gently', correct: true },
					{
						text: 'is pulled very gently',
						hint: 'That is what aluminium does. Water does the opposite.'
					}
				]
			},
			scene: { entities: grapeScene(false) },
			live: ({ revealed }) => ({
				scene: { entities: grapeScene(revealed === true) },
				metrics:
					revealed === true
						? {
								mat: 'water (grape)',
								kind: 'diamagnetic',
								chi: '?',
								pull: 'pushed away, weakly'
							}
						: { mat: 'water (grape)', kind: '?', chi: '?', pull: '?' }
			})
		},
		{
			short: 'Tiny magnets inside',
			chapter: 'explore',
			title: 'What the atoms do in a field',
			body: [
				'An electron going round an atom is a tiny current loop, and a current loop is a tiny magnet. Electrons also spin, which makes each one a tiny magnet too. Switch the field on and off.',
				'In water, the tiny magnets cancel in pairs. The field nudges the electrons’ motion so they make a weak field <b>against</b> it: pushed away. In aluminium, each atom is a tiny magnet; the field lines a few of them up, but heat keeps jumbling them: weakly pulled.',
				'In iron, neighbouring atoms lock together in patches called <b>domains</b>. A field swings whole domains into line, so the pull is huge.'
			],
			callout: {
				kind: 'warn',
				text: 'Every material answers a magnetic field. “Non-magnetic” only means the answer is tiny: water changes the field inside it by about one part in 100 000.'
			},
			changes: ['− magnet and grape', '+ three samples, atom by atom', '+ field on / off switch'],
			metrics: {
				mat: 'water, aluminium, iron',
				kind: 'dia-, para-, ferro-',
				chi: '?',
				pull: 'none'
			},
			interact: {
				kind: 'toggle',
				key: 'field',
				label: 'Field',
				value: 'off',
				options: [
					{ value: 'off', label: 'Field off' },
					{ value: 'on', label: 'Field on' }
				]
			},
			scene: { entities: atomScene(false) },
			live: (v) => {
				const on = String(v.field) === 'on';
				return {
					scene: { entities: atomScene(on) },
					metrics: {
						mat: 'water, aluminium, iron',
						kind: 'dia-, para-, ferro-',
						chi: '?',
						pull: on ? 'push, weak pull, strong pull' : 'none'
					}
				};
			}
		},
		{
			short: 'How much extra field',
			chapter: 'derive',
			title: 'Measuring the answer: χ and μr',
			body: [
				'Put a core inside a coil whose own field is $B_0$. The core’s tiny magnets add a field of their own, in proportion to $B_0$: call it $\\chi B_0$. The number <b>$\\chi$</b> (chi) is the <b>susceptibility</b>.',
				'So the field inside is $B = B_0 + \\chi B_0 = (1 + \\chi) B_0$. Write $\\mu_r = 1 + \\chi$, the <b>relative permeability</b>: <b>$B = \\mu_r B_0$</b>.',
				'Water: $\\chi$ is negative, $-9.0 \\times 10^{-6}$. Aluminium: positive, $+2.2 \\times 10^{-5}$. Soft iron: about 2000 times the field.'
			],
			callout: {
				kind: 'tip',
				text: 'Textbooks often write this with the magnetising field $H = B_0 / \\mu_0$ and the magnetisation $M = \\chi H$: $B = \\mu_0 (H + M) = \\mu_0 \\mu_r H$. It is the same rule.'
			},
			changes: ['− atom boxes', '+ coil with a core', '+ core switch'],
			metrics: CORES.empty.metrics,
			interact: {
				kind: 'toggle',
				key: 'core',
				label: 'Core',
				value: 'empty',
				options: [
					{ value: 'empty', label: 'Empty' },
					{ value: 'water', label: 'Water' },
					{ value: 'aluminium', label: 'Aluminium' },
					{ value: 'iron', label: 'Soft iron' }
				]
			},
			scene: coreScene('empty').scene,
			live: (v) => {
				const c = String(v.core);
				return coreScene(c === 'water' || c === 'aluminium' || c === 'iron' ? c : 'empty');
			}
		},
		{
			short: 'Heat the iron',
			chapter: 'explore',
			title: 'A red-hot nail falls off',
			body: [
				'A blacksmith’s iron, heated until it glows, no longer sticks to a magnet. Heat the nail with the slider.',
				'As the iron warms, its atoms jiggle harder and the tiny magnets wobble out of line. At <b>770 °C</b>, iron’s <b>Curie temperature</b>, the domains fall apart completely. Above it, iron is only paramagnetic, and the nail drops.',
				'Cool it down again and the domains re-form: it is ferromagnetic once more.'
			],
			callout: {
				kind: 'concept',
				text: 'Paramagnets weaken as they warm too: $\\chi$ is roughly proportional to $1/T$, with $T$ in kelvin (Curie’s law). Heat jumbles their tiny magnets.'
			},
			changes: ['− coil', '+ magnet holding a nail', '+ temperature slider'],
			metrics: heatScene(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'T',
						label: 'Temperature (°C)',
						min: 20,
						max: 900,
						value: 20,
						snaps: TEMPS
					}
				]
			},
			scene: heatScene(20).scene,
			live: (v) => {
				const t = Number(v.T);
				const T = TEMPS.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a), 20);
				return heatScene(T);
			}
		},
		{
			short: 'Soft iron or steel',
			chapter: 'insight',
			title: 'Why steel stays a magnet',
			body: [
				'You met this in electromagnets: soft iron stops being a magnet when the current stops, but steel keeps its magnetism. Now you can see why.',
				'In soft iron, the domain walls slide easily, so the domains jumble again as soon as the field goes. In steel, the walls get stuck on tiny flaws in the metal, so the domains <b>stay lined up</b>: a <b>permanent magnet</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Soft iron goes in electromagnets and transformer cores, where the field must switch on and off. Hard materials such as steel and neodymium alloys make the permanent magnets in motors, speakers and earphones.'
			},
			changes: ['− nail and slider', '+ soft iron and steel after the current stops'],
			metrics: { mat: 'soft iron, steel', kind: 'ferromagnetic', chi: 'thousands', pull: 'strong' },
			scene: { entities: offScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A coil with an iron core',
			body: [
				'An empty coil makes a field of 0.40 mT. You slide in a soft iron core with $\\mu_r = 1500$. What is the field inside the core, in tesla?'
			],
			revealBody: [
				'$B = \\mu_r B_0 = 1500 \\times 0.40$ mT $= 600$ mT $= 0.60$ T. The iron multiplies the coil’s field 1500 times. That is why every electromagnet has an iron core.'
			],
			changes: [
				'− domain boxes',
				'+ coil with an iron core',
				'~ (after you answer) the working fills in'
			],
			metrics: { mat: 'soft iron core', kind: 'ferromagnetic', chi: '1499', pull: 'strong' },
			interact: {
				kind: 'input',
				prompt: 'B = … T',
				answer: 0.6,
				tolerance: 0.01,
				hints: [
					{ values: [600], text: 'That is in millitesla. Divide by 1000 to get tesla.' },
					{
						values: [0.0004, 0.0006],
						text: 'Multiply the coil’s field by $\\mu_r = 1500$.'
					}
				],
				otherHint: 'Work out $1500 \\times 0.40$ mT, then change mT to T.'
			},
			scene: { entities: ironProblem(false) },
			live: ({ revealed }) => ({ scene: { entities: ironProblem(revealed === true) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electrons in atoms are tiny current loops, so every material answers a magnetic field.</li><li><b>Diamagnets</b> (water, copper): $\\chi$ small and negative, weakly pushed away. <b>Paramagnets</b> (aluminium, oxygen): $\\chi$ small and positive, weakly pulled.</li><li><b>Ferromagnets</b> (iron, nickel, cobalt): domains line up, $\\chi$ in the thousands, strongly pulled.</li><li>$\\mu_r = 1 + \\chi$ and <b>$B = \\mu_r B_0$</b>.</li><li>Above the Curie temperature (770 °C for iron), a ferromagnet becomes paramagnetic. Soft iron lets go of its magnetism; steel keeps it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: so far fields have stayed steady. Faraday found that a field that changes makes a voltage, the idea behind every generator.'
			},
			changes: ['− problem', '+ recap card'],
			metrics: M_IRON,
			scene: {
				entities: {
					...coil('iron', 'coil alone: $B_0 = 0.50$ mT', 'core: soft iron'),
					rules: panel(
						430,
						60,
						350,
						[
							'Diamagnet: $\\chi < 0$, pushed away',
							'Paramagnet: small $\\chi > 0$, pulled',
							'Ferromagnet: domains, huge $\\chi$',
							'$\\mu_r = 1 + \\chi$, $B = \\mu_r B_0$',
							'Curie temperature: iron 770 °C'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is weakly pushed away by a strong magnet?',
			choices: [
				{ text: 'aluminium' },
				{ text: 'iron' },
				{ text: 'water', correct: true },
				{ text: 'oxygen' }
			],
			explain:
				'Water is diamagnetic ($\\chi$ small and negative). Aluminium and oxygen are paramagnetic, iron ferromagnetic.'
		},
		{
			kind: 'choice',
			question: 'An iron nail is heated above 800 °C and held near a magnet. It is now…',
			choices: [
				{ text: 'still strongly pulled' },
				{ text: 'only weakly pulled', correct: true },
				{ text: 'weakly pushed away' },
				{ text: 'turned into a permanent magnet' }
			],
			explain:
				'Above its Curie temperature (770 °C) iron’s domains break up and it behaves as a paramagnet.'
		},
		{
			kind: 'number',
			question:
				'A coil makes 0.50 mT on its own. With a soft iron core of $\\mu_r = 800$ inside, the field is…',
			answer: 0.4,
			tolerance: 0.005,
			unit: 'T',
			explain: '$B = \\mu_r B_0 = 800 \\times 0.50$ mT $= 400$ mT $= 0.40$ T.'
		}
	]
};

export default lesson;
