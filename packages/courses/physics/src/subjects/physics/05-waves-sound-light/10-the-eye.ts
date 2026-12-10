import type { Entity } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/10-the-eye.md
 * No physics kit yet: the eye is a circle (eyeball), arcs (cornea, retina),
 * segments (iris, optic nerve) and a polygon lens. Not to scale. The cornea
 * and lens are drawn as one thin-lens bend at x = EL, 200 units in front of
 * the retina; glasses are a second thin lens at x = GX. Rays are traced with
 * the paraxial rule: slope after a lens = slope before − height ÷ f.
 *
 * Power P = 1/f (f in metres): Riya's far point 50 cm → −2.0 D; +2.5 D → 40 cm.
 */

type Entities = Record<string, Entity>;

// ── The eye ─────────────────────────────────────────────────────────────────
const EX = 520; // eyeball centre
const Y = 225; // axis
const ER = 125; // eyeball radius
const EL = 440; // where the cornea + lens bend the light
const RET = 640; // retina, on the axis
const D = RET - EL; // 200
const GX = 300; // glasses
const NEAR_X = 60; // a book or newspaper 25 cm away (not to scale)
const rad = (d: number) => (d * Math.PI) / 180;

/** A lens outline centred on (x, cy): converging (thick middle) or diverging (thin middle). */
function lensShape(x: number, cy: number, H: number, kind: 'conv' | 'div', T: number): Entity {
	const pts: number[] = [];
	const half = (t: number) => (kind === 'conv' ? T * (1 - t * t) + 1 : 2.5 + T * t * t);
	for (let i = 0; i <= 12; i++) {
		const t = -1 + i / 6;
		pts.push(x + half(t), cy + H * t);
	}
	for (let i = 12; i >= 0; i--) {
		const t = -1 + i / 6;
		pts.push(x - half(t), cy + H * t);
	}
	return polygon(pts, { tone: 'blue', fill: 0.25 });
}

/** The cornea: an arc bulging in front of the eyeball, meeting it 35° above and below the axis. */
function cornea(): Entity {
	const ax = EX - ER * Math.cos(rad(35));
	const ay = ER * Math.sin(rad(35));
	const front = 378;
	const cx = (ax * ax + ay * ay - front * front) / (2 * (ax - front));
	const r = cx - front;
	const a = (Math.atan2(ay, ax - cx) * 180) / Math.PI;
	return arc(cx, Y, r, a, 360 - a, { tone: 'blue' });
}

function eye(lensT = 6): Entities {
	return {
		ball: circle(EX, Y, ER, { tone: 'ink' }),
		cornea: cornea(),
		irisT: segment(428, 146, 428, 190, { width: 6, tone: 'muted' }),
		irisB: segment(428, 260, 428, 304, { width: 6, tone: 'muted' }),
		eyeLens: lensShape(EL + 6, Y, 40, 'conv', lensT),
		retina: arc(EX, Y, ER - 3, -55, 55, { tone: 'teal' }),
		retina2: arc(EX, Y, ER - 7, -50, 50, { tone: 'teal' }),
		nerveT: segment(643, 212, 735, 204, { width: 2.5, tone: 'ink' }),
		nerveB: segment(643, 238, 735, 246, { width: 2.5, tone: 'ink' })
	};
}

interface Lens {
	x: number;
	f: number;
}

/** Heights (up = +) along a ray: at the start, at each lens, and at the retina. */
function trace(x0: number, h0: number, s0: number, lenses: Lens[]) {
	const pts: [number, number][] = [[x0, h0]];
	let x = x0;
	let h = h0;
	let s = s0;
	for (const L of lenses) {
		h += s * (L.x - x);
		x = L.x;
		pts.push([x, h]);
		s -= h / L.f;
	}
	const hEnd = h + s * (RET - x);
	pts.push([RET, hEnd]);
	// Where it crosses the axis after the last lens (Infinity if it never does).
	const meet = s === 0 ? Infinity : x - h / s;
	return { pts, meet, hEnd };
}

interface Rays {
	/** null: parallel light from far away; else the x of a point source on the axis. */
	source: number | null;
	eyeF: number;
	glasses?: { f: number; kind: 'conv' | 'div'; label: string };
	/** Heights of the three rays at the first lens they meet. */
	spread?: number;
}

/** Three rays into the eye, the glasses (if any) and a sharp dot or a blur patch on the retina. */
function rays(o: Rays): Entities {
	const first = o.glasses ? GX : EL;
	const spread = o.spread ?? (o.glasses ? 18 : 25);
	const lenses: Lens[] = [
		{ x: GX, f: o.glasses ? o.glasses.f : Infinity },
		{ x: EL, f: o.eyeF }
	];
	const out: Entities = {};
	const ends: number[] = [];
	let meet = Infinity;
	[-spread, 0, spread].forEach((hf, k) => {
		const x0 = o.source ?? 40;
		const s0 = o.source === null ? 0 : hf / (first - x0);
		const t = trace(x0, o.source === null ? hf : 0, s0, lenses);
		t.pts.slice(1).forEach(([x, h], j) => {
			const [px, ph] = t.pts[j]!;
			out[`r${k}_${j}`] = segment(px, Y - ph, x, Y - h, { tone: 'given', width: 2.5 });
		});
		ends.push(Y - t.hEnd);
		if (hf !== 0) meet = t.meet;
	});
	const lo = Math.min(...ends);
	const hi = Math.max(...ends);
	if (hi - lo > 4) {
		out.blur = segment(RET, lo, RET, hi, { width: 7, tone: 'error' });
		out.spotL = text(690, 160, 'blur', { size: 16, tone: 'error' });
		if (meet > RET && meet < 775)
			[0, 2].forEach((k) => {
				out[`d${k}`] = segment(RET, ends[k]!, meet, Y, {
					tone: 'given',
					width: 1.5,
					dashed: true,
					alpha: 0.7
				});
			});
	} else {
		out.sharp = counter(RET, Y, { r: 5, tone: 'result' });
		out.spotL = text(690, 160, 'sharp', { size: 16, tone: 'result' });
	}
	if (o.glasses) {
		out.glasses = lensShape(GX, Y, 70, o.glasses.kind, 9);
		out.glassesL = text(GX, 135, o.glasses.label, { size: 15, tone: 'blue' });
	}
	return out;
}

/** Focal length of the eye that focuses a point at x = src (or far away) on the retina. */
const focusFor = (src: number | null) => (src === null ? D : 1 / (1 / D + 1 / (EL - src)));

// Riya: short-sighted, focal length 140 instead of 200 for far things.
const RIYA_F = 140;
/** Diverging glasses that make parallel light seem to come from where Riya can focus. */
const RIYA_G = -(1 / (1 / RIYA_F - 1 / D) - (EL - GX));
// Grandpa: long-sighted, his eye can't get stronger than focal length 165.
const GRANDPA_F = 165;
/** Converging glasses that make the newspaper seem far enough away for him to focus. */
const GRANDPA_G = (() => {
	const virt = 1 / (1 / GRANDPA_F - 1 / D) - (EL - GX); // virtual object distance from the glasses
	const real = GX - NEAR_X;
	return 1 / (1 / real - 1 / virt);
})();

const notToScale = (): Entities => ({
	nts: text(725, 418, 'not to scale', { size: 14, tone: 'muted' })
});

// ── Steps ───────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...eye(),
		board: rect(40, 150, 110, 150, { tone: 'ink', fill: 0.85, width: 2 }),
		boardL: text(95, 325, 'board, 6 m away', { size: 16 }),
		blurL: text(95, 350, 'blurry!', { size: 16, tone: 'error' }),
		book: rect(245, 300, 56, 38, { tone: 'accent', fill: 0.3, width: 2 }),
		bookL: text(273, 362, 'book: sharp', { size: 16, tone: 'result' }),
		q: text(400, 45, 'Riya’s glasses: −2.0. What does that mean?', { size: 20, tone: 'unknown' }),
		...notToScale()
	};
}

function insideEye(): Entities {
	const tx = 110;
	const tTop = Y - 70;
	const u = EL - tx;
	const imgY = Y + (70 * D) / u;
	const out: Entities = {
		...eye(),
		tree: segment(tx, Y, tx, tTop, { arrow: 'end', width: 4, tone: 'accent' }),
		treeL: text(tx, Y + 22, 'tree', { size: 15, tone: 'accent' }),
		img: segment(RET - 2, Y, RET - 2, imgY, { arrow: 'end', width: 4, tone: 'result' }),
		imgL: text(705, 300, 'image: upside down', { size: 15, tone: 'result' }),
		corneaL: text(372, 128, 'cornea', { size: 15, tone: 'blue' }),
		irisL: text(400, 325, 'iris', { size: 15, tone: 'muted' }),
		lensL: text(470, 168, 'lens', { size: 15, tone: 'blue' }),
		retinaL: text(690, 128, 'retina', { size: 15, tone: 'teal' }),
		nerveL: text(735, 185, 'optic nerve', { size: 15 }),
		...notToScale()
	};
	[-25, 0, 25].forEach((h, k) => {
		out[`t${k}a`] = segment(tx, tTop, EL, Y - h, { tone: 'given', width: 2.5 });
		out[`t${k}b`] = segment(EL, Y - h, RET - 2, imgY, { tone: 'given', width: 2.5 });
	});
	return out;
}

function accommodate(near: boolean) {
	const src = near ? NEAR_X : null;
	const e: Entities = {
		...eye(near ? 12 : 6),
		...rays({ source: src, eyeF: focusFor(src) }),
		muscleL: text(EX, 385, near ? 'muscle tightened: lens fat' : 'muscle relaxed: lens thin', {
			size: 16,
			tone: 'blue'
		}),
		...notToScale()
	};
	if (near) {
		e.src = counter(NEAR_X, Y, { r: 7, tone: 'accent' });
		e.srcL = text(NEAR_X + 30, Y + 32, 'book, 25 cm', { size: 15, tone: 'accent' });
	} else e.srcL = text(120, 172, 'from far away', { size: 15, tone: 'given' });
	return {
		scene: { entities: e },
		metrics: {
			look: near ? 'a book, 25 cm' : 'far away',
			meet: 'on the retina',
			glasses: 'none'
		}
	};
}

const RIYA_GLASSES = { f: RIYA_G, kind: 'div' as const, label: 'glasses: −2.0 D' };

function riya(o: { revealed: boolean; glasses?: boolean; question?: boolean }): Entities {
	const e: Entities = {
		...eye(),
		whoL: text(EX, 385, 'Riya’s eye', { size: 16 }),
		srcL: text(120, 172, 'from the far board', { size: 15, tone: 'given' }),
		...notToScale()
	};
	if (o.question) e.q = text(400, 45, 'Where do the rays meet?', { size: 20, tone: 'unknown' });
	if (!o.revealed) {
		[-25, 0, 25].forEach((h, k) => {
			e[`r${k}_0`] = segment(40, Y - h, EL, Y - h, { tone: 'given', width: 2.5 });
		});
		return e;
	}
	return {
		...e,
		...rays({ source: null, eyeF: RIYA_F, ...(o.glasses ? { glasses: RIYA_GLASSES } : {}) })
	};
}

function glassesScene(on: boolean) {
	return {
		scene: { entities: riya({ revealed: true, glasses: on }) },
		metrics: on
			? { look: 'the board, far away', meet: 'on the retina', glasses: 'diverging, −2.0 D' }
			: { look: 'the board, far away', meet: 'in front of the retina', glasses: 'none' }
	};
}

function powerScene(): Entities {
	const AY = 140;
	const lx = 580;
	const fx = 180; // 50 cm in front, at 8 units per cm
	const out: Entities = {
		axis2: segment(25, AY, 775, AY, { tone: 'muted', width: 1.5 }),
		glasses: lensShape(lx, AY, 70, 'div', 9),
		glassesL: text(lx, 50, 'Riya’s glasses', { size: 15, tone: 'blue' }),
		F: counter(fx, AY, { r: 5, tone: 'ink' }),
		FL: text(fx, AY + 22, 'F', { size: 16 }),
		farL: text(fx, AY + 46, '(Riya’s far point)', { size: 15 }),
		dim: segment(fx, 240, lx, 240, { arrow: 'both', width: 2, tone: 'muted' }),
		dimL: text((fx + lx) / 2, 222, '$f$ = 50 cm', { size: 16 }),
		work: panel(
			30,
			280,
			330,
			['$P = \\dfrac{1}{f} = \\dfrac{1}{-0.50\\ \\text{m}}$', '$P = -2.0$ D'],
			{ title: 'Power of Riya’s glasses', highlight: 1 }
		),
		strong: text(580, 345, 'shorter focal length → stronger lens', { size: 16, tone: 'result' })
	};
	[-35, 0, 35].forEach((h, k) => {
		const y = AY - h;
		out[`p${k}a`] = segment(40, y, lx, y, { tone: 'given', width: 2.5 });
		const dx = lx - fx;
		const dy = y - AY;
		const t = (770 - lx) / dx;
		out[`p${k}b`] = segment(lx, y, 770, y + t * dy, { tone: 'given', width: 2.5, arrow: 'end' });
		if (h !== 0)
			out[`p${k}c`] = segment(lx, y, fx, AY, {
				tone: 'given',
				width: 1.5,
				dashed: true,
				alpha: 0.7
			});
	});
	return out;
}

function grandpa(on: boolean) {
	return {
		scene: {
			entities: {
				...eye(),
				whoL: text(EX, 385, 'Grandpa’s eye', { size: 16 }),
				src: counter(NEAR_X, Y, { r: 7, tone: 'accent' }),
				srcL: text(NEAR_X + 30, Y + 32, 'newspaper, 25 cm', { size: 15, tone: 'accent' }),
				...rays({
					source: NEAR_X,
					eyeF: GRANDPA_F,
					...(on
						? { glasses: { f: GRANDPA_G, kind: 'conv' as const, label: 'reading glasses: +2.5 D' } }
						: {})
				}),
				...notToScale()
			}
		},
		metrics: on
			? { look: 'a newspaper, 25 cm', meet: 'on the retina', glasses: 'converging, +2.5 D' }
			: { look: 'a newspaper, 25 cm', meet: 'behind the retina', glasses: 'none' }
	};
}

const lesson: LessonInput = {
	id: 'the-eye',
	title: 'The eye, and how glasses fix it',
	summary:
		'Riya can read her book but not the board, and her new glasses say −2.0. Look inside the eye to see what goes wrong, and how a thin piece of curved glass puts it right.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['lenses'],
	metrics: [
		{ key: 'look', label: 'Looking at' },
		{ key: 'meet', label: 'Rays meet' },
		{ key: 'glasses', label: 'Glasses' }
	],
	goals: [
		{
			text: 'Name the parts of the eye that focus light and say what image forms on the retina',
			step: 2
		},
		{ text: 'Explain accommodation: the lens gets fatter to focus on near things', step: 3 },
		{ text: 'Explain short sight and how a diverging lens corrects it', step: 5 },
		{
			text: 'Work out a lens’s power in dioptres from its focal length, $P = \\frac{1}{f}$',
			step: 6
		},
		{ text: 'Explain long sight and how a converging lens corrects it', step: 7 }
	],
	steps: [
		{
			short: 'Blurry board',
			chapter: 'problem',
			title: 'Why can’t Riya read the board?',
			body: [
				'Riya sits at the back of the class. The writing on the board is blurry, but she reads her book perfectly well. The optician gives her glasses marked <b>−2.0</b>.',
				'What is going wrong inside her eye? How does a thin piece of curved glass in front of it fix the problem, and what does −2.0 mean?'
			],
			changes: ['+ side view of an eye', '+ blurry board, sharp book', '+ “−2.0”'],
			metrics: { look: '?', meet: '?', glasses: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Inside the eye',
			chapter: 'insight',
			title: 'The eye makes a picture at the back',
			body: [
				'Light enters through the clear front window, the <b>cornea</b>, and the hole in the coloured iris, the <b>pupil</b>. The cornea and the <b>lens</b> behind it are both converging, so together they bring the light to a focus on the <b>retina</b>, the screen lining the back of the eye.',
				'Like any far object in front of a converging lens, the tree makes a small, real, <b>upside-down</b> image there. The retina sends it along the optic nerve to your brain, which turns it the right way up.'
			],
			callout: {
				kind: 'concept',
				text: 'Most of the bending happens at the cornea; the lens does the fine adjustment. In these pictures both are drawn as one bend.'
			},
			changes: [
				'− board, book and question',
				'+ labels on the parts of the eye',
				'+ tree and three rays',
				'+ upside-down image on the retina'
			],
			metrics: { look: 'a tree, far away', meet: 'on the retina', glasses: 'none' },
			scene: { entities: insideEye() }
		},
		{
			short: 'Near and far',
			chapter: 'explore',
			title: 'The lens changes shape',
			body: [
				'Rays from a far object arrive almost parallel. Rays from a near book spread out more, so they need <b>more bending</b> to meet on the retina.',
				'Your eye manages this by changing the shape of its lens. For near things, a ring of muscle around the lens tightens and the lens bulges <b>fatter</b>: a fatter lens has a shorter focal length and bends light more. For far things the muscle relaxes and the lens is pulled thin. This is called <b>accommodation</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A young eye can focus from far away down to about 25 cm, its near point. Hold a book closer than that and the words blur, however hard you try.'
			},
			changes: [
				'− tree and labels',
				'+ switch: far or near',
				'~ the lens gets fatter for the near book'
			],
			metrics: accommodate(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'd',
				label: 'Looking at',
				value: 'far',
				options: [
					{ value: 'far', label: 'Far away' },
					{ value: 'near', label: 'Near (25 cm)' }
				]
			},
			scene: accommodate(false).scene,
			live: (v) => accommodate(String(v.d) === 'near')
		},
		{
			short: 'Short sight',
			chapter: 'predict',
			title: 'Where do Riya’s rays meet?',
			body: [
				'Riya’s eyeball is a little too long from front to back, or it bends light a little too strongly. Light from the far board arrives as parallel rays. Where do they meet?'
			],
			revealBody: [
				'They meet <b>in front of the retina</b>, then cross and spread out again. Each point of the board becomes a blurry patch on the retina. This is <b>short sight</b> (myopia): near things are clear, far things blur.',
				'Near things still work. Their spreading rays need more bending, and Riya’s eye has bending to spare.'
			],
			callout: {
				kind: 'warn',
				text: 'Short sight doesn’t mean weak eyes. A short-sighted eye bends light too much for far things, not too little.'
			},
			changes: [
				'− switch',
				'+ Riya’s eye and rays from the far board',
				'~ (after you answer) the rays cross in front of the retina and blur'
			],
			metrics: { look: 'the board, far away', meet: '?', glasses: 'none' },
			predict: {
				question: 'Light from the far board meets…',
				choices: [
					{ text: 'in front of the retina', correct: true },
					{
						text: 'behind the retina',
						hint: 'That is long sight: an eye that is too short or bends too weakly. Riya’s eye is too long, so the light meets before it reaches the back.'
					},
					{
						text: 'on the retina, but the picture is too small',
						hint: 'Size isn’t the problem. Light from each point of the board must meet at one point on the retina, or the picture is blurred.'
					},
					{
						text: 'nowhere: her eye’s lens is too weak to focus it',
						hint: 'Short sight is the opposite of a weak eye. Riya’s eye bends light too much, not too little.'
					}
				]
			},
			scene: { entities: riya({ revealed: false, question: true }) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: riya({ revealed: true, question: true }) },
							metrics: {
								look: 'the board, far away',
								meet: 'in front of the retina',
								glasses: 'none'
							}
						}
					: {}
		},
		{
			short: 'Diverging glasses',
			chapter: 'explore',
			title: 'Spread the light a little first',
			body: [
				'Put a <b>diverging</b> lens in front of Riya’s eye. It spreads the parallel rays a little before they go in, so her strong eye brings them together a little later: <b>on the retina</b>.',
				'Switch the glasses on and off. Without them, the rays cross too early. With them, the board is sharp.'
			],
			changes: ['+ switch: glasses on or off', '+ diverging glasses'],
			metrics: glassesScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'g',
				label: 'Glasses',
				value: 'off',
				options: [
					{ value: 'off', label: 'Without glasses' },
					{ value: 'on', label: 'With glasses' }
				]
			},
			scene: glassesScene(false).scene,
			live: (v) => glassesScene(String(v.g) === 'on')
		},
		{
			short: 'What −2.0 means',
			chapter: 'derive',
			title: 'Power in dioptres',
			body: [
				'Riya sees sharply only up to 50 cm away: her <b>far point</b>. Her glasses must make light from the far board look as if it comes from 50 cm away, where her eye can focus it.',
				'A diverging lens spreads parallel light as if it came from its focus. So she needs a diverging lens with a focal length of 50 cm. Opticians describe a lens by its <b>power</b>, $P = \\frac{1}{f}$, with $f$ in metres, in <b>dioptres</b> (D). Diverging lenses get a minus sign: $P = \\frac{1}{-0.50\\text{ m}} = -2.0$ D.',
				'A shorter focal length means a stronger lens and a bigger power: a lens with $f = 25$ cm has a power of $\\frac{1}{0.25} = 4$ D.'
			],
			callout: {
				kind: 'insight',
				text: 'On a prescription, minus means diverging (for short sight) and plus means converging (for long sight). The bigger the number, the stronger the lens.'
			},
			changes: [
				'− eye and switch',
				'+ the glasses lens on its own, traced back to F',
				'+ the power, worked out'
			],
			metrics: { look: 'the board, far away', meet: 'on the retina', glasses: 'diverging, −2.0 D' },
			scene: { entities: powerScene() }
		},
		{
			short: 'Long sight',
			chapter: 'explore',
			title: 'Long sight: near things blur',
			body: [
				'Riya’s grandfather has the opposite problem. His eyeball is a little too short, so his eye can’t bend the light enough. Rays from a newspaper 25 cm away reach the retina <b>before they meet</b>, so the print blurs. Far things are fine. This is <b>long sight</b> (hypermetropia).',
				'A <b>converging</b> lens adds the bending his eye lacks. Switch the reading glasses on: the rays now meet on the retina. Most people also need reading glasses after about 40 to 45, for a different reason: the eye’s lens gets too stiff to bulge. That is called <b>presbyopia</b>, and a converging lens helps it too.'
			],
			callout: {
				kind: 'warn',
				text: 'Long-sighted doesn’t mean you see far better than everyone else. It means far things are fine but near things are blurred.'
			},
			changes: [
				'− glasses lens and panel',
				'+ Grandpa’s eye and a near newspaper',
				'+ switch: reading glasses on or off'
			],
			metrics: grandpa(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'g',
				label: 'Glasses',
				value: 'off',
				options: [
					{ value: 'off', label: 'Without glasses' },
					{ value: 'on', label: 'With glasses' }
				]
			},
			scene: grandpa(false).scene,
			live: (v) => grandpa(String(v.g) === 'on')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The cornea and lens focus light into a small, real, <b>upside-down</b> image on the <b>retina</b>.</li><li>The lens changes shape to focus: fatter for near things. This is <b>accommodation</b>.</li><li><b>Short sight:</b> light from far things meets in front of the retina. A <b>diverging</b> (minus) lens fixes it.</li><li><b>Long sight:</b> light from near things meets behind the retina. A <b>converging</b> (plus) lens fixes it.</li><li>Power $P = \\frac{1}{f}$, $f$ in metres, in dioptres: −2.0 D is a diverging lens with $f = 50$ cm.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why a glass prism splits white light into a rainbow.'
			},
			changes: ['− Grandpa’s eye', '+ Riya’s eye with glasses and the rule'],
			metrics: glassesScene(true).metrics,
			scene: {
				entities: {
					...riya({ revealed: true, glasses: true }),
					rule: text(400, 45, 'Minus lens for short sight. Plus lens for long sight.', { size: 20 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A converging lens has a focal length of 0.25 m. What is its power, in dioptres?',
			answer: 4,
			unit: 'D',
			explain: '$P = \\frac{1}{f} = \\frac{1}{0.25} = 4$ D.'
		},
		{
			kind: 'choice',
			question:
				'Dadi can see far away well but can’t focus on her newspaper. Which lens helps her?',
			choices: [
				{ text: 'a diverging (minus) lens' },
				{ text: 'a converging (plus) lens', correct: true },
				{ text: 'flat glass' },
				{ text: 'no lens can help' }
			],
			explain:
				'She is long-sighted: light from near things meets behind the retina, and a converging lens fixes it.'
		},
		{
			kind: 'choice',
			question: 'You look up from a far-off tree to read a book. Your eye’s lens…',
			choices: [
				{ text: 'gets thinner' },
				{ text: 'gets fatter', correct: true },
				{ text: 'stays the same' },
				{ text: 'moves out of the eye' }
			],
			explain: 'A fatter lens focuses near things on the retina. This is accommodation.'
		}
	]
};

export default lesson;
