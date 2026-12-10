import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/08-surface-tension.md
 * No physics kit yet: water is a pale rect or polygon with an open polygon
 * for its surface, particles are counters, the needle is a rect (side view)
 * or circle (end-on), the film frame is an open polygon with a segment wire,
 * the capillary tube is two segments. Persistent ids: needle, surf, water,
 * frame / film / wire / pull, tube walls tL / tR and column col.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const G_ACC = 9.8;
const fmt = (v: number, dp = 2) => String(Number(v.toFixed(dp)));
const G_WATER = 0.073; // N/m
const G_SOAP = 0.025; // N/m
const NEEDLE_L = 0.04; // m
const NEEDLE_M = 7800 * Math.PI * 0.0005 ** 2 * NEEDLE_L; // 0.245 g
const NEEDLE_W = NEEDLE_M * G_ACC * 1000; // 2.40 mN
const EDGE = 2 * NEEDLE_L; // 0.08 m
const lift = (g: number) => g * EDGE * 1000; // mN
/** Lift as shown: 5.84 mN for clean water, 2.0 mN for soapy. */
const liftTxt = (g: number) => `${lift(g).toFixed(g === G_SOAP ? 1 : 2)} mN`;
const W_TXT = `${fmt(NEEDLE_W, 1)} mN`;
/** Soap-film force in mN on a wire L cm long. */
const filmF = (L: number) => 2 * G_SOAP * (L / 100) * 1000;
/** Capillary rise in cm and rim pull in mN for a tube of radius r mm. */
const riseCm = (r: number) => ((2 * G_WATER) / (1000 * G_ACC * (r / 1000))) * 100;
const rimPull = (r: number) => G_WATER * 2 * Math.PI * (r / 1000) * 1000;

// ---- Step 1: needle on a dish, side view ----
function dish(): Entities {
	return {
		water: rect(40, 240, 420, 170, { tone: 'blue', fill: 0.22, width: 2 }),
		surf: polygon([40, 240, 140, 240, 160, 246, 340, 246, 360, 240, 460, 240], {
			open: true,
			width: 2.5,
			tone: 'blue'
		}),
		needle: rect(150, 238, 200, 8, { tone: 'ink', fill: 0.9, width: 1 }),
		needleL: text(250, 205, 'steel needle, 4 cm long', { size: 17 })
	};
}

// ---- Step 2: particles ----
const PR = 13;
function particles(where: string): Entities {
	const surface = where === 'surface';
	const out: Entities = {
		mag: rect(80, 150, 360, 230, { tone: 'blue', fill: 0.15, width: 2 }),
		air: text(120, 128, 'air', { size: 16, tone: 'muted' })
	};
	const pick = surface ? { x: 260, y: 166 } : { x: 260, y: 294 };
	for (let k = 0; k < 7; k++)
		for (let i = 0; i < 11; i++) {
			const x = 100 + 32 * i;
			const y = 166 + 32 * k;
			const on = x === pick.x && y === pick.y;
			out[`p${k}_${i}`] = counter(x, y, { r: PR, tone: on ? 'accent' : 'blue' });
		}
	const dirs = surface ? [180, 0, 270, 225, 315] : [0, 45, 90, 135, 180, 225, 270, 315];
	dirs.forEach((d, n) => {
		const a = (d * Math.PI) / 180;
		const c = Math.cos(a);
		const s = -Math.sin(a);
		out[`a${n}`] = segment(pick.x + PR * c, pick.y + PR * s, pick.x + 34 * c, pick.y + 34 * s, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent'
		});
	});
	out.t1 = text(615, 160, surface ? 'at the surface:' : 'inside:', { size: 17 });
	out.t1b = text(615, 188, surface ? 'nothing pulls it up' : 'pulled equally every way', {
		size: 17
	});
	out.t2 = text(615, 228, surface ? 'net pull: inwards' : 'net pull: none', {
		size: 17,
		tone: surface ? 'result' : 'muted'
	});
	if (surface) out.net = segment(615, 255, 615, 330, { arrow: 'end', width: 5, tone: 'result' });
	return out;
}

// ---- Step 3: the raindrop ----
const SPHERE_R = (3 / (4 * Math.PI)) ** (1 / 3); // cm, for 1 cm³
const SPHERE_A = 4 * Math.PI * SPHERE_R ** 2; // 4.84 cm²
function drop(revealed: boolean): Entities {
	const out: Entities = {
		cap: text(250, 140, 'a small raindrop, falling', { size: 17 })
	};
	if (!revealed) {
		out.q = text(250, 230, '?', { size: 60, tone: 'unknown' });
		return out;
	}
	out.sph = circle(250, 230, 80 * SPHERE_R, { tone: 'blue', filled: true });
	out.sphL = text(250, 310, `sphere: ${fmt(SPHERE_A)} cm²`, { size: 17, tone: 'result' });
	out.cube = rect(520, 190, 80, 80, { tone: 'muted', fill: 0.3, width: 2 });
	out.cubeL = text(560, 310, 'cube: 6 cm²', { size: 17 });
	out.same = text(560, 150, 'same volume: 1 cm³', { size: 17 });
	return out;
}

// ---- Steps 4–5: a soap film on a wire frame ----
const FU = 25; // scene units per cm
const RAIL = 140;
const GF: Frame = { x: 520, y: 70, w: 240, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 5 };

function film(L: number, x: number): Entities {
	const B = RAIL + FU * L;
	const sx = 60 + FU * x;
	const mid = (RAIL + B) / 2;
	const F = filmF(L);
	return {
		film: rect(60, RAIL, FU * x, FU * L, { tone: 'teal', fill: 0.3, width: 0 }),
		frame: polygon([420, RAIL, 60, RAIL, 60, B, 420, B], { open: true, width: 3, tone: 'ink' }),
		wire: segment(sx, RAIL - 8, sx, B + 8, { width: 5, tone: 'ink' }),
		pull: segment(sx, mid, sx + 20 * F, mid, { arrow: 'end', width: 4, tone: 'accent' }),
		pullL: text(sx + 8, RAIL - 22, `F = ${fmt(F)} mN`, {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		lenL: text(sx, B + 26, `L = ${L} cm`, { size: 16 }),
		filmL: text(sx - 8, RAIL - 22, `film ${x} cm`, { size: 16, tone: 'muted', anchor: 'end' })
	};
}

function filmSlider(L: number, x: number) {
	const F = filmF(L);
	return {
		scene: {
			entities: {
				...film(L, x),
				gf: axes(GF, { xstep: 2, ystep: 1, xlabel: 'wire length L (cm)', ylabel: 'force (mN)' }),
				line: plot(GF, [0, 0, 10, filmF(10)], { tone: 'accent', width: 3 }),
				now: point(GF, L, F, { tone: 'accent', r: 7 }),
				read: text(640, 405, `L = ${L} cm: F = ${fmt(F)} mN`, { size: 17 })
			}
		},
		metrics: { gamma: '?', F: `${fmt(F)} mN`, W: '—', h: '—' }
	};
}

// ---- Steps 6–7: the needle end-on ----
const NX = 250;
const NY = 250;
function dipSurface(): number[] {
	const pts: number[] = [40, 240];
	for (let i = 0; i <= 10; i++) {
		const x = 190 + 5 * i;
		pts.push(x, 240 + 14 * ((x - 190) / 50) ** 2);
	}
	pts.push(NX, 261);
	for (let i = 10; i >= 0; i--) {
		const x = 310 - 5 * i;
		pts.push(x, 240 + 14 * ((310 - x) / 50) ** 2);
	}
	pts.push(460, 240);
	return pts;
}
const FLAT = (() => {
	const n = dipSurface().length / 2;
	const pts: number[] = [];
	for (let i = 0; i < n; i++) pts.push(40 + (420 * i) / (n - 1), 240);
	return pts;
})();

function endOn(soap: boolean): Entities {
	const surf = soap ? FLAT : dipSurface();
	const out: Entities = {
		water: polygon([...surf, 460, 410, 40, 410], { tone: 'blue', fill: 0.22, width: 0 }),
		surf: polygon(surf, { open: true, width: 2.5, tone: 'blue' }),
		dishB: polygon([40, 230, 40, 410, 460, 410, 460, 230], { open: true, width: 2, tone: 'ink' }),
		needleL: text(NX, 160, 'needle (seen end-on)', { size: 16 })
	};
	if (soap) {
		out.needle = circle(NX, 398, 10, { tone: 'ink', filled: true });
		return out;
	}
	out.needle = circle(NX, NY, 10, { tone: 'ink', filled: true });
	// Surface pulls slant up and away along the surface at each contact.
	const len = 50;
	const ux = 1 / Math.hypot(1, 0.56);
	const uy = 0.56 * ux;
	out.pL = segment(240, 254, 240 - len * ux, 254 - len * uy, {
		arrow: 'end',
		width: 4,
		tone: 'teal'
	});
	out.pR = segment(260, 254, 260 + len * ux, 254 - len * uy, {
		arrow: 'end',
		width: 4,
		tone: 'teal'
	});
	out.pLL = text(150, 205, 'surface pull', { size: 16, tone: 'teal' });
	out.pRL = text(350, 205, 'surface pull', { size: 16, tone: 'teal' });
	out.fW = segment(NX, NY + 12, NX, NY + 12 + 20 * NEEDLE_W, {
		arrow: 'end',
		width: 4,
		tone: 'accent'
	});
	out.fWL = text(NX + 12, NY + 44, `weight ${W_TXT}`, {
		size: 16,
		anchor: 'start',
		tone: 'accent'
	});
	return out;
}

function detergent(key: string) {
	const soap = key === 'soap';
	const g = soap ? G_SOAP : G_WATER;
	return {
		scene: {
			entities: {
				...endOn(soap),
				r0: text(620, 125, `surface tension: ${g} N/m`, { size: 17 }),
				r1: text(620, 160, `most lift: ${liftTxt(g)}`, { size: 17 }),
				r2: text(620, 195, `weight: ${W_TXT}`, { size: 17 }),
				r3: text(620, 240, soap ? 'it sinks' : 'it floats', {
					size: 22,
					tone: soap ? 'error' : 'result'
				})
			}
		},
		metrics: { gamma: `${g} N/m`, F: liftTxt(g), W: W_TXT, h: '—' }
	};
}

// ---- Steps 8–9: capillary rise ----
const TX = 250;
const BEAKER_TOP = 330;
const HU = 30; // scene units per cm of rise
function capillary(r: number): Entities {
	const w = 20 * r;
	const h = riseCm(r);
	const top = BEAKER_TOP - HU * h;
	return {
		water: rect(60, BEAKER_TOP, 380, 80, { tone: 'blue', fill: 0.22, width: 0 }),
		beaker: polygon([60, 280, 60, 410, 440, 410, 440, 280], { open: true, width: 3, tone: 'ink' }),
		col: rect(TX - w, top, 2 * w, BEAKER_TOP + 50 - top, { tone: 'blue', fill: 0.5, width: 0 }),
		tL: segment(TX - w - 2, 110, TX - w - 2, 380, { width: 2.5, tone: 'muted' }),
		tR: segment(TX + w + 2, 110, TX + w + 2, 380, { width: 2.5, tone: 'muted' }),
		hB: segment(300, BEAKER_TOP, 300, top, { arrow: 'both', width: 2, tone: 'result' }),
		hL: text(312, (BEAKER_TOP + top) / 2, `h = ${fmt(h)} cm`, {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		tubeL: text(TX, 88, `glass tube, radius ${r} mm`, { size: 16 })
	};
}

function capSlider(r: number) {
	return {
		scene: {
			entities: {
				...capillary(r),
				work: panel(
					480,
					90,
					290,
					[
						'pull up: $\\gamma \\times 2\\pi r$',
						'weight: $\\rho \\times \\pi r^2 h \\times g$',
						'$h = \\dfrac{2\\gamma}{\\rho g r}$',
						`r = ${r} mm: h = ${fmt(riseCm(r))} cm`
					],
					{ title: 'Why it climbs', lineH: 38, size: 17, highlight: 3 }
				)
			}
		},
		metrics: {
			gamma: `${G_WATER} N/m`,
			F: `${fmt(rimPull(r))} mN`,
			W: `${fmt(rimPull(r))} mN`,
			h: `${fmt(riseCm(r))} cm`
		}
	};
}

const lesson: LessonInput = {
	id: 'surface-tension',
	title: 'Surface tension: why drops are round',
	summary:
		'Steel is nearly 8 times as dense as water, yet a steel needle can lie on water without sinking. One drop of soap and it sinks. Find the stretched skin on every liquid.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['fluid-pressure', 'particle-model'],
	metrics: [
		{ key: 'gamma', label: 'Surface tension' },
		{ key: 'F', label: 'Surface pull' },
		{ key: 'W', label: 'Weight' },
		{ key: 'h', label: 'Capillary rise' }
	],
	goals: [
		{ text: 'Explain surface tension with the particle model', step: 2 },
		{ text: 'Explain why small drops are spheres', step: 3 },
		{ text: 'Find surface tension as force per metre of edge, $\\gamma = F \\div L$', step: 5 },
		{ text: 'Work out whether the surface can hold up a needle', step: 6 },
		{ text: 'See how detergent lowers surface tension', step: 7 },
		{ text: 'Find how high water climbs in a thin tube', step: 8 }
	],
	steps: [
		{
			short: 'A floating needle',
			chapter: 'problem',
			title: 'Why doesn’t the steel needle sink?',
			body: [
				'Lay a steel sewing needle very gently on still water. It stays on top, resting in a tiny dip in the surface.',
				'Steel is 7.8 times as dense as water, so a needle should sink, and it does if you push it under. <b>What holds it up on the surface?</b>'
			],
			changes: ['+ dish of water with a needle on it', '+ densities', '+ the question'],
			metrics: { gamma: '?', F: '?', W: W_TXT, h: '—' },
			scene: {
				entities: {
					...dish(),
					tbl: table(
						500,
						150,
						[
							['', 'density'],
							['steel', '7800 kg/m³'],
							['water', '1000 kg/m³']
						],
						{ colW: [100, 150], rowH: 44, header: true, size: 18 }
					),
					q: text(625, 320, 'Why doesn’t it sink?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Pulled inwards',
			chapter: 'explore',
			title: 'The particles at the surface are pulled inwards',
			body: [
				'The particles of a liquid pull on their neighbours; that is what holds a liquid together. A particle deep inside is pulled <b>equally in every direction</b>, so the pulls cancel.',
				'Switch to a particle at the surface. There is almost nothing above it, so it is pulled only sideways and down: <b>inwards</b>. The surface particles pull tight on each other, and the surface behaves like a stretched skin. This is <b>surface tension</b>.'
			],
			changes: ['− dish and table', '+ magnified water particles', '+ inside / surface chooser'],
			metrics: { gamma: '?', F: '?', W: W_TXT, h: '—' },
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'Particle',
				value: 'inside',
				options: [
					{ value: 'inside', label: 'Inside' },
					{ value: 'surface', label: 'At the surface' }
				]
			},
			scene: { entities: particles('inside') },
			live: (v) => ({ scene: { entities: particles(String(v.where)) } })
		},
		{
			short: 'The shape of a drop',
			chapter: 'predict',
			title: 'What shape is a falling raindrop?',
			body: [
				'Drawings and emoji often show raindrops with a point on top. What shape is a small raindrop really, as it falls?'
			],
			revealBody: [
				'A small raindrop is a <b>sphere</b>. Its surface pulls inwards everywhere and squeezes the water into the shape with the <b>smallest surface</b> for its volume.',
				'Compare shapes of the same volume, 1 cm³: a cube has 6 cm² of surface, a sphere only 4.84 cm².'
			],
			callout: {
				kind: 'warn',
				text: 'Real raindrops are never teardrops. Small ones are spheres; big ones get flattened underneath by the air, like a bun.'
			},
			changes: [
				'− particles',
				'+ a falling raindrop: shape unknown',
				'~ (after you answer) sphere and cube compared'
			],
			metrics: { gamma: '?', F: '?', W: W_TXT, h: '—' },
			predict: {
				question: 'A small raindrop, as it falls, is shaped like…',
				choices: [
					{
						text: 'a teardrop, pointed at the top',
						hint: 'That’s how drops are drawn, but photos of falling drops show no point. Which shape has the least surface?'
					},
					{ text: 'a sphere', correct: true },
					{
						text: 'a flat disc, squashed by the air',
						hint: 'Only big drops get flattened a little by the air. In a small drop the surface pull wins.'
					}
				]
			},
			scene: { entities: drop(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: drop(true) } } : {})
		},
		{
			short: 'A soap film',
			chapter: 'explore',
			title: 'A soap film pulls on a wire',
			body: [
				'Dip a wire frame in soapy water to make a film, and hold the sliding wire with a force meter. The film pulls the wire in, like a stretched skin.',
				'Change the wire’s length $L$: the force grows in proportion, <b>0.5 mN for every 1 cm</b> of wire. Now change how far the film is pulled out. The force <b>doesn’t change</b> at all.'
			],
			callout: {
				kind: 'warn',
				text: 'A liquid surface is not a rubber sheet. Pull a film out further and new particles move up into the surface, so its pull stays the same. A rubber sheet would pull harder.'
			},
			changes: [
				'− raindrop and cube',
				'+ wire frame with a soap film',
				'+ graph of force against wire length',
				'+ two sliders'
			],
			metrics: filmSlider(5, 8).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'L', label: 'Wire length L (cm)', min: 2, max: 10, step: 1, value: 5 },
					{ key: 'x', label: 'Film length (cm)', min: 4, max: 12, step: 2, value: 8 }
				]
			},
			scene: filmSlider(5, 8).scene,
			live: (v) =>
				filmSlider(
					Math.min(10, Math.max(2, Math.round(Number(v.L)))),
					Math.min(12, Math.max(4, Math.round(Number(v.x))))
				)
		},
		{
			short: 'Force per metre',
			chapter: 'derive',
			title: 'Surface tension: $\\gamma = F \\div 2L$',
			body: [
				'<b>Surface tension</b> $\\gamma$ (gamma) is the pull of a surface on each metre of its edge: $\\gamma = F \\div \\text{length}$, in N/m.',
				'A film is thin, but it has <b>two surfaces</b>, front and back, so $2L$ of surface edge pulls on the wire: $F = 2\\gamma L$. Here $\\gamma = 0.0025 \\div 0.10 = 0.025$ N/m for soapy water. Clean water is stronger: 0.073 N/m at 20 °C.'
			],
			callout: {
				kind: 'concept',
				text: 'N/m is the same as J/m²: surface tension is also the energy needed to make each square metre of new surface.'
			},
			changes: ['− sliders and graph', '+ surface tension working'],
			metrics: { gamma: `${G_SOAP} N/m`, F: `${fmt(filmF(5))} mN`, W: '—', h: '—' },
			scene: {
				entities: {
					...film(5, 8),
					work: panel(
						470,
						70,
						300,
						[
							'a film has 2 surfaces',
							'$F = 2\\gamma L$',
							'$\\gamma = \\dfrac{F}{2L} = \\dfrac{0.0025}{2 \\times 0.05}$',
							`$\\gamma = ${G_SOAP}$ N/m (soapy water)`,
							`clean water: $\\gamma = ${G_WATER}$ N/m`
						],
						{ title: 'Surface tension $\\gamma$', lineH: 38, size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Can it hold the needle?',
			chapter: 'technique',
			title: 'The needle, by numbers',
			body: [
				'The needle is 4 cm long and 1 mm thick, with a mass of 0.245 g, so it weighs 2.4 mN. The water surface touches it along both sides: $2 \\times 4 = 8$ cm of edge.',
				'Each metre of edge can pull with up to 0.073 N, so the surface can lift up to $0.073 \\times 0.08 = 0.00584$ N = <b>5.84 mN</b>, more than twice the needle’s weight. The surface dips under the needle until its slanting pull holds it up.'
			],
			changes: ['− frame and film', '+ needle end-on in its dip, with forces', '+ working'],
			metrics: { gamma: `${G_WATER} N/m`, F: `${fmt(lift(G_WATER))} mN`, W: W_TXT, h: '—' },
			scene: {
				entities: {
					...endOn(false),
					work: panel(
						468,
						90,
						310,
						[
							`needle: ${fmt(NEEDLE_M * 1000, 3)} g, weight ${W_TXT}`,
							'edge: $2 \\times 4$ cm $= 0.08$ m',
							`most lift: $${G_WATER} \\times 0.08 = ${fmt(lift(G_WATER))}$ mN`,
							`${fmt(lift(G_WATER))} mN > ${W_TXT}: it floats`
						],
						{ title: 'Can the surface hold it?', lineH: 40, size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Add a drop of soap',
			chapter: 'explore',
			title: 'Detergent weakens the skin',
			body: [
				'Add one drop of washing-up liquid to the water. Detergent lowers the surface tension to about 0.025 N/m.',
				'Now the most the surface can lift is $0.025 \\times 0.08 = 0.002$ N = <b>2.0 mN</b>, less than the needle’s 2.4 mN. The needle breaks through and sinks.'
			],
			callout: {
				kind: 'tip',
				text: 'This is why detergent helps wash clothes: with a weaker surface, water doesn’t sit in drops on the cloth but spreads and soaks in.'
			},
			changes: ['− the working', '+ clean water or detergent chooser'],
			metrics: detergent('clean').metrics,
			interact: {
				kind: 'toggle',
				key: 'water',
				label: 'Water',
				value: 'clean',
				options: [
					{ value: 'clean', label: 'Clean water' },
					{ value: 'soap', label: 'With detergent' }
				]
			},
			scene: detergent('clean').scene,
			live: (v) => detergent(String(v.water))
		},
		{
			short: 'Water climbs a tube',
			chapter: 'derive',
			title: 'Capillary rise: $h = 2\\gamma \\div \\rho g r$',
			body: [
				'Stand a thin glass tube in water: the water <b>climbs up inside it</b>. Water sticks to clean glass, and the surface pulls up all the way round the rim, with $\\gamma$ on each metre: a pull of $\\gamma \\times 2\\pi r$.',
				'The column rises until its weight, $\\rho \\times \\pi r^2 h \\times g$, equals that pull. So $h = \\dfrac{2\\gamma}{\\rho g r}$. Change the tube: <b>half the radius, twice the height</b>. This is <b>capillary rise</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Paper towels and the cotton wick in a diya lift liquid this way, and it helps water up the thin tubes in plant stems (tall plants also need other effects). Mercury does the opposite: it doesn’t stick to glass, so it sinks in a thin tube.'
			},
			changes: [
				'− dish and needle',
				'+ beaker with a thin glass tube',
				'+ working',
				'+ tube radius slider'
			],
			metrics: capSlider(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'r', label: 'Tube radius (mm)', min: 0.25, max: 1, step: 0.25, value: 0.5 }
				]
			},
			scene: capSlider(0.5).scene,
			live: (v) => capSlider(Math.min(1, Math.max(0.25, Number(v.r))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Particles at a surface are pulled <b>inwards</b>, so the surface acts like a stretched skin: <b>surface tension</b>.</li><li>The surface pulls itself as small as it can, so small drops are <b>spheres</b>.</li><li>$\\gamma$ = pull per metre of edge, in N/m: 0.073 N/m for clean water. A film has two surfaces: $F = 2\\gamma L$.</li><li>The pull doesn’t grow when a surface is stretched; detergent makes it weaker.</li><li>Capillary rise: $h = \\dfrac{2\\gamma}{\\rho g r}$. Thinner tube, higher water.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: thermodynamics, starting with what “the same temperature” really means.'
			},
			changes: ['− the working', '+ recap card'],
			metrics: capSlider(0.5).metrics,
			scene: {
				entities: {
					...capillary(0.5),
					rules: panel(
						480,
						70,
						290,
						[
							'Surface pulled in: a skin',
							'Small drops are spheres',
							'$\\gamma$ = pull per metre (N/m)',
							'Film: $F = 2\\gamma L$',
							'$h = 2\\gamma \\div \\rho g r$'
						],
						{ title: 'Rules', lineH: 40, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A needle floats on water. One drop of detergent makes it sink. Why?',
			choices: [
				{ text: 'Detergent makes the water denser' },
				{
					text: 'Detergent lowers the surface tension, so the surface can’t hold the needle up',
					correct: true
				},
				{ text: 'Detergent makes the needle heavier' },
				{ text: 'Detergent raises the surface tension, and the needle is pulled under' }
			],
			explain:
				'The surface can lift at most $\\gamma \\times$ the length of edge. Detergent lowers $\\gamma$, and the most the surface can lift drops below the needle’s weight.'
		},
		{
			kind: 'number',
			question:
				'A soap film ($\\gamma = 0.025$ N/m) pulls on a sliding wire 5 cm long. How hard does the film pull on the wire? (Answer in mN; 1 mN = 0.001 N.)',
			answer: 2.5,
			tolerance: 0.01,
			unit: 'mN',
			explain:
				'The film has two surfaces, so $F = 2\\gamma L = 2 \\times 0.025 \\times 0.05 = 0.0025$ N = 2.5 mN.'
		}
	]
};

export default lesson;
