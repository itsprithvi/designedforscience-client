import type { Entity } from '@dfs/engine';
import { angle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/08-total-internal-reflection.md
 * No physics kit yet: the half-round block is a polygon, beams are segments
 * (Snell's law at the flat face, sin(out) = n sin(in)), angle marks are
 * `angle`s. The fibre is a polygon band and a small ray tracer below reflects
 * the beam off its walls (the bend is drawn as 0.5° facets).
 *
 * Glass n = 1.5: 30° → 48.6°, 41° → 79.8°, 42°+ → no beam out; c = 41.8°.
 * Water 1.33: c = 48.8°, 45° → 70.1°. Diamond 2.42: c = 24.4°.
 * Fibre: gentle bend hits the walls at 82°, 62°, 62°, 77°; sharp bend 82°, 32° (escapes).
 */

type Entities = Record<string, Entity>;
type Pt = readonly [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

// ── The half-round block (steps 2–5) ────────────────────────────────────────
const CX = 420; // centre of the flat face
const CY = 230;
const RB = 170; // block radius
const L = 170; // length of the beams leaving C
const N_GLASS = 1.5;

/** Angle in the air for an inside angle i (degrees), or null when no light gets out. */
function outAngle(i: number, n: number): number | null {
	const s = n * Math.sin(rad(i));
	if (s > 1 + 1e-9) return null;
	return deg(Math.asin(Math.min(1, s)));
}
const critical = (n: number) => deg(Math.asin(1 / n));
const whole = (d: number) => `${Math.round(d)}°`;
const oneDp = (d: number) => `${Number(d.toFixed(1))}°`;

function block(material: string, normalLabel = true): Entities {
	const pts: number[] = [];
	for (let a = 90; a <= 270; a += 5)
		pts.push(CX + RB * Math.cos(rad(a)), CY - RB * Math.sin(rad(a)));
	return {
		block: polygon(pts, { tone: 'blue', fill: 0.2, width: 2.5 }),
		blockL: text(372, 388, material, { size: 16, tone: 'blue' }),
		airL: text(720, 320, 'air', { size: 16, tone: 'muted' }),
		normal: segment(255, CY, 760, CY, { dashed: true, width: 1.5, tone: 'muted' }),
		normalL: text(735, CY + 20, 'normal', { size: 15, tone: 'muted', alpha: normalLabel ? 1 : 0 })
	};
}

interface BeamOpts {
	/** Label the angle marks with these instead of whole degrees. */
	inLabel?: string;
	outLabel?: string;
}

/** The beam inside at i degrees, its reflection, and the beam in the air (if any). */
function beams(i: number, n: number, o: BeamOpts = {}): Entities {
	const c = Math.cos(rad(i));
	const s = Math.sin(rad(i));
	const r = outAngle(i, n);
	const escapes = r !== null;
	const ro = r ?? 90;
	const out: Entities = {
		inA: segment(CX - 200 * c, CY + 200 * s, CX - 100 * c, CY + 100 * s, {
			arrow: 'end',
			width: 3,
			tone: 'error'
		}),
		inB: segment(CX - 100 * c, CY + 100 * s, CX, CY, { width: 3, tone: 'error' }),
		refl: segment(CX, CY, CX - L * c, CY - L * s, {
			arrow: 'end',
			width: 3,
			tone: 'error',
			alpha: escapes ? 0.3 : 1
		}),
		out: segment(CX, CY, CX + L * Math.cos(rad(ro)), CY - L * Math.sin(rad(ro)), {
			arrow: 'end',
			width: 3,
			tone: 'error',
			alpha: escapes ? 1 : 0
		})
	};
	if (i > 0.5)
		out.aIn = angle(CX, CY, 180, 180 + i, { r: 46, tone: 'accent', label: o.inLabel ?? whole(i) });
	if (escapes && ro > 0.5)
		out.aOut = angle(CX, CY, 0, ro, { r: 46, tone: 'given', label: o.outLabel ?? whole(ro) });
	return out;
}

// steps 2–3
function tilt(i: number, withReadout: boolean) {
	const r = outAngle(i, N_GLASS);
	const e: Entities = { ...block('glass'), ...beams(i, N_GLASS) };
	if (withReadout)
		e.read = text(
			600,
			410,
			r === null ? `inside ${i}° → no light gets out` : `inside ${i}° → outside ${whole(r)}`,
			{ size: 18, tone: r === null ? 'error' : 'result' }
		);
	return {
		scene: { entities: e },
		metrics: {
			inside: `${i}°`,
			outside: r === null ? 'none: all reflected' : whole(r),
			crit: '?'
		}
	};
}

function predictScene(revealed: boolean): Entities {
	const e: Entities = {
		...block('glass'),
		...beams(revealed ? 50 : 30, N_GLASS),
		q: text(600, 45, 'What happens at 50°?', { size: 20, tone: 'unknown' })
	};
	if (revealed) e.allL = text(300, 80, 'all reflected', { size: 16, tone: 'error' });
	return e;
}

// step 4
function criticalScene(): Entities {
	const c = critical(N_GLASS);
	return {
		...block('glass', false),
		...beams(c, N_GLASS, { inLabel: '$c$', outLabel: '90°' }),
		skimL: text(CX, 40, 'skims the surface (90°)', { size: 15, tone: 'error' }),
		work: panel(
			485,
			60,
			285,
			[
				'$\\sin(\\text{outside}) = n \\times \\sin(\\text{inside})$',
				'$\\sin 90^\\circ = 1.50 \\times \\sin c$',
				'$\\sin c = \\dfrac{1}{1.50} = 0.667$',
				'$c = 41.8^\\circ$'
			],
			{ title: 'Critical angle of glass', highlight: 3, size: 17 }
		)
	};
}

// step 5
const MATERIALS = {
	water: { name: 'water', n: 1.33 },
	glass: { name: 'glass', n: 1.5 },
	diamond: { name: 'diamond', n: 2.42 }
} as const;
type Material = keyof typeof MATERIALS;

function materialScene(m: Material) {
	const { name, n } = MATERIALS[m];
	const c = critical(n);
	const r = outAngle(45, n);
	const e: Entities = {
		...block(name),
		...beams(45, n),
		read1: text(610, 380, `critical angle of ${name}: ${whole(c)}`, { size: 17 }),
		read2: text(
			610,
			406,
			r === null ? '45° is more, so all of it reflects' : '45° is less, so light gets out',
			{ size: 17, tone: r === null ? 'error' : 'result' }
		)
	};
	if (r === null) e.allL = text(300, 80, 'all reflected', { size: 16, tone: 'error' });
	return {
		scene: { entities: e },
		metrics: {
			inside: '45°',
			outside: r === null ? 'none: all reflected' : whole(r),
			crit: oneDp(c)
		}
	};
}

// ── The fibre (steps 1, 6, 8) ───────────────────────────────────────────────
const W = 40; // fibre width
const X0 = 50; // left end
const Y0 = 130; // centre line of the straight entry
const A = 310; // where the bend starts
const YE = 420; // bottom end
const TILT = 8; // beam angle to the axis, degrees
const FACETS = 180;

/** The two walls of a fibre whose centre line bends down with radius R: outer, inner. */
function walls(R: number): [Pt[], Pt[]] {
	const wall = (side: -1 | 1): Pt[] => {
		const r = R - side * (W / 2);
		const pts: Pt[] = [
			[X0, Y0 + side * (W / 2)],
			[A, Y0 + side * (W / 2)]
		];
		for (let k = 1; k <= FACETS; k++) {
			const a = Math.PI / 2 - (k * Math.PI) / 2 / FACETS;
			pts.push([A + r * Math.cos(a), Y0 + R - r * Math.sin(a)]);
		}
		pts.push([A + r, YE]);
		return pts;
	};
	return [wall(-1), wall(1)];
}

interface Trace {
	path: Pt[];
	hits: number[];
	/** Where the beam escapes through the wall, and the direction it leaves in. */
	leak: { at: Pt; dir: Pt } | null;
}

/** Follow the beam from the left end, reflecting off the walls. */
function traceFibre(R: number): Trace {
	const segs: [Pt, Pt][] = [];
	for (const w of walls(R)) for (let k = 0; k < w.length - 1; k++) segs.push([w[k]!, w[k + 1]!]);
	const crit = critical(N_GLASS);
	let p: Pt = [X0, Y0];
	let d: Pt = [Math.cos(rad(TILT)), Math.sin(rad(TILT))];
	const path: Pt[] = [p];
	const hits: number[] = [];
	for (let n = 0; n < 40; n++) {
		let best: { t: number; ex: number; ey: number } | null = null;
		for (const [q1, q2] of segs) {
			const ex = q2[0] - q1[0];
			const ey = q2[1] - q1[1];
			const den = -d[0] * ey + d[1] * ex;
			if (Math.abs(den) < 1e-12) continue;
			const rx = q1[0] - p[0];
			const ry = q1[1] - p[1];
			const t = (-rx * ey + ry * ex) / den;
			const s = (d[0] * ry - d[1] * rx) / den;
			if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9 && (!best || t < best.t)) best = { t, ex, ey };
		}
		if (!best) {
			// Out through the open bottom end.
			const t = (YE - p[1]) / d[1];
			path.push([p[0] + t * d[0], YE]);
			return { path, hits, leak: null };
		}
		p = [p[0] + best.t * d[0], p[1] + best.t * d[1]];
		path.push(p);
		const len = Math.hypot(best.ex, best.ey);
		let nx = -best.ey / len;
		let ny = best.ex / len;
		let dot = d[0] * nx + d[1] * ny;
		if (dot < 0) {
			nx = -nx;
			ny = -ny;
			dot = -dot;
		}
		// (nx, ny) now points out of the fibre.
		const inc = deg(Math.acos(Math.min(1, dot)));
		hits.push(inc);
		if (inc < crit) {
			const tx = N_GLASS * (d[0] - dot * nx);
			const ty = N_GLASS * (d[1] - dot * ny);
			const k = Math.sqrt(Math.max(0, 1 - tx * tx - ty * ty));
			return { path, hits, leak: { at: p, dir: [tx + k * nx, ty + k * ny] } };
		}
		d = [d[0] - 2 * dot * nx, d[1] - 2 * dot * ny];
	}
	return { path, hits, leak: null };
}

function fibreBand(R: number): Entity {
	const [outer, inner] = walls(R);
	const pts: number[] = [];
	for (const [x, y] of outer) pts.push(x, y);
	for (const [x, y] of [...inner].reverse()) pts.push(x, y);
	return polygon(pts, { tone: 'blue', fill: 0.2, width: 2.5 });
}

const GENTLE = 200;
const SHARP = 30;
const torch = (): Entities => ({
	torch: rect(20, Y0 - 13, 26, 26, { tone: 'ink', fill: 0.8, width: 2 }),
	torchL: text(33, Y0 + 36, 'torch', { size: 15 })
});

function puzzleScene(): Entities {
	return {
		fibre: fibreBand(GENTLE),
		...torch(),
		fibreL: text(200, 82, 'glass fibre (drawn much wider than real)', { size: 15, tone: 'blue' }),
		inArrow: segment(60, Y0, 140, Y0, { arrow: 'end', width: 3, tone: 'error' }),
		inL: text(115, Y0 + 36, 'light in', { size: 15, tone: 'error' }),
		glow: counter(A + GENTLE, YE, { r: 10, tone: 'accent' }),
		glowL: text(A + GENTLE + 90, YE - 6, 'light out?', { size: 16, tone: 'unknown' }),
		q: text(400, 35, 'Light goes in straight lines. How does it get round the bend?', {
			size: 18,
			tone: 'unknown'
		})
	};
}

function fibreScene(bend: 'gentle' | 'sharp', readout = true) {
	const R = bend === 'gentle' ? GENTLE : SHARP;
	const tr = traceFibre(R);
	const e: Entities = { fibre: fibreBand(R), ...torch() };
	tr.path.slice(1).forEach((q, k) => {
		const p = tr.path[k]!;
		e[`b${k}`] = segment(p[0], p[1], q[0], q[1], { width: 3, tone: 'error' });
	});
	tr.path.slice(1, tr.leak ? undefined : -1).forEach((q, k) => {
		e[`h${k}`] = counter(q[0], q[1], { r: 4, tone: 'error' });
	});
	const smallest = Math.min(...tr.hits);
	if (tr.leak) {
		const { at, dir } = tr.leak;
		const ex = at[0] + 90 * dir[0];
		const ey = at[1] + 90 * dir[1];
		e.leak = segment(at[0], at[1], ex, ey, { arrow: 'end', width: 3, tone: 'error' });
		e.leakL = text(ex + 8, ey - 14, 'light leaks out', {
			size: 16,
			tone: 'error',
			anchor: 'start'
		});
	}
	e.glow = counter(A + R, YE, { r: 10, tone: 'accent', alpha: tr.leak ? 0 : 1 });
	if (readout) {
		e.read1 = text(
			635,
			160,
			tr.leak
				? `angle at the wall: ${whole(smallest)}`
				: `smallest angle at a wall: ${whole(smallest)}`,
			{ size: 17 }
		);
		e.read2 = text(
			635,
			188,
			tr.leak ? 'less than 42°: light escapes' : 'more than 42°: all reflects',
			{ size: 17, tone: tr.leak ? 'error' : 'result' }
		);
	}
	return {
		scene: { entities: e },
		metrics: tr.leak
			? { inside: whole(smallest), outside: 'light escapes', crit: '41.8°' }
			: { inside: `${whole(smallest)} (smallest)`, outside: 'none: all reflected', crit: '41.8°' }
	};
}

const lesson: LessonInput = {
	id: 'total-internal-reflection',
	title: 'Total internal reflection and optical fibres',
	summary:
		'Your messages travel as light through glass threads under the sea, round every bend. How does light, which goes in straight lines, follow a curve?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['refraction'],
	metrics: [
		{ key: 'inside', label: 'Angle inside' },
		{ key: 'outside', label: 'Angle outside' },
		{ key: 'crit', label: 'Critical angle' }
	],
	goals: [
		{
			text: 'See that light leaving glass bends away from the normal, and past a certain angle can’t get out at all',
			step: 3
		},
		{ text: 'Find the critical angle from $\\sin c = \\frac{1}{n}$', step: 4 },
		{
			text: 'Say when total internal reflection can happen: from a slower material into a faster one, beyond the critical angle',
			step: 5
		},
		{ text: 'Explain how an optical fibre carries light round bends', step: 6 }
	],
	steps: [
		{
			short: 'A thread of glass',
			chapter: 'problem',
			title: 'How does light follow a bend?',
			body: [
				'The internet reaches your phone through cables on the sea floor, linking Chennai and Mumbai to the rest of the world. Inside each cable are <b>optical fibres</b>: threads of very pure glass, thinner than a hair. Your messages travel along them as flashes of light.',
				'Light travels in straight lines. Yet the fibre curves, and the light still comes out at the far end. <b>How does light follow a bend?</b>'
			],
			changes: [
				'+ glass fibre with a bend',
				'+ light going in at one end',
				'+ “light out?” at the other'
			],
			metrics: { inside: '?', outside: '?', crit: '?' },
			scene: { entities: puzzleScene() }
		},
		{
			short: 'Glass to air',
			chapter: 'predict',
			title: 'What happens if you tilt the beam more?',
			body: [
				'Shine a thin beam through a half-round glass block, aimed at the middle of its flat face. The beam meets the flat face at 30° to the <b>normal</b>, the line at right angles to the surface.',
				'It leaves into the air bent <b>away from the normal</b>, at 49°, because light speeds up as it leaves glass. A faint part also reflects back into the glass. Now tilt the beam to 50° inside the glass. What happens?'
			],
			revealBody: [
				'No light comes out at all. <b>All of it reflects back into the glass</b>, as if the flat face were a perfect mirror.',
				'This is <b>total internal reflection</b>: total because all the light reflects, internal because it happens inside the glass.'
			],
			changes: [
				'− fibre',
				'+ half-round glass block with a beam',
				'~ (after you answer) the beam tilts to 50° and all of it reflects'
			],
			metrics: { inside: '30°', outside: '49°', crit: '?' },
			predict: {
				question: 'At 50° to the normal inside the glass, the beam…',
				choices: [
					{
						text: 'gets out into the air, bent even more, at about 80°',
						hint: 'A small tilt inside makes a big tilt outside. The beam outside reaches 90°, skimming the surface, long before 50° inside.'
					},
					{
						text: 'gets out along the surface, at 90°',
						hint: 'The beam skims the surface at one inside angle only, a little under 42°. Tilt it more and it can’t bend any further and still get out.'
					},
					{ text: 'reflects back into the glass, all of it', correct: true },
					{
						text: 'goes straight out without bending',
						hint: 'Light bends whenever it crosses into a different material at a slant. The bigger the slant, the more it bends.'
					}
				]
			},
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: { inside: '50°', outside: 'none: all reflected', crit: '?' }
						}
					: {}
		},
		{
			short: 'Tilt the beam',
			chapter: 'explore',
			title: 'Turn the beam slowly',
			body: [
				'Drag the slider to tilt the beam inside the glass. At 0° it goes straight out. As you tilt it, the beam in the air bends further from the normal, and it tilts <b>faster than the beam inside</b>.',
				'At 41° inside, the beam outside is already at 80°, almost skimming the surface. At 42° and beyond, none gets out: the reflected beam is suddenly bright.'
			],
			callout: {
				kind: 'tip',
				text: 'A little light always reflects from glass, which is why you see a faint reflection in a window. Total internal reflection is different: all of the light reflects, so none is lost.'
			},
			changes: ['+ angle slider', '+ readout'],
			metrics: tilt(30, true).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'i', label: 'Angle inside the glass (°)', min: 0, max: 60, step: 1, value: 30 }
				]
			},
			scene: tilt(30, true).scene,
			live: (v) => tilt(Number(v.i), true)
		},
		{
			short: 'The critical angle',
			chapter: 'derive',
			title: 'Where the beam can bend no further',
			body: [
				'The beam in the air can bend at most to 90°, lying along the surface. The inside angle that makes this happen is the <b>critical angle</b>, $c$.',
				'Snell’s law, $\\frac{\\sin i}{\\sin r} = n$, works backwards too, with the angle in air still on top. For light leaving glass ($n = 1.50$): $\\sin(\\text{outside}) = n \\times \\sin(\\text{inside})$. Since $\\sin 90^\\circ = 1$, the critical angle has $\\sin c = \\frac{1}{1.50}$, so $c = 41.8°$.',
				'At 50° inside, Snell’s law asks for $\\sin(\\text{outside}) = 1.50 \\times 0.766 = 1.15$. No angle has a sine bigger than 1, so there is no way out: all the light reflects.'
			],
			callout: {
				kind: 'concept',
				text: 'In short: $\\sin c = \\frac{1}{n}$. The bigger the refractive index, the smaller the critical angle.'
			},
			changes: ['− slider', '~ beam at the critical angle, skimming the surface', '+ the working'],
			metrics: { inside: '41.8°', outside: '90°', crit: '41.8°' },
			scene: { entities: criticalScene() }
		},
		{
			short: 'Water, glass, diamond',
			chapter: 'explore',
			title: 'Same beam, three materials',
			body: [
				'Keep the beam at 45° and change what the block is made of. In water the critical angle is 49°, so a 45° beam still gets out, bent to 70°. In glass (42°) and diamond (24°) it is trapped.',
				'Diamond’s tiny critical angle traps light inside a cut stone. It reflects round and round and only escapes through the top faces. That is why diamonds sparkle.'
			],
			callout: {
				kind: 'warn',
				text: 'Total internal reflection only happens when light tries to leave a material where it is slower (glass, water) for one where it is faster (air). Light going from air into glass always gets in, bending towards the normal.'
			},
			changes: ['− panel', '+ material switch: water, glass, diamond', '~ beam fixed at 45°'],
			metrics: materialScene('glass').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Material',
				value: 'glass',
				options: [
					{ value: 'water', label: 'Water' },
					{ value: 'glass', label: 'Glass' },
					{ value: 'diamond', label: 'Diamond' }
				]
			},
			scene: materialScene('glass').scene,
			live: (v) => {
				const m = String(v.m);
				return materialScene(m === 'water' || m === 'diamond' ? m : 'glass');
			}
		},
		{
			short: 'Inside a fibre',
			chapter: 'explore',
			title: 'Bouncing round the bend',
			body: [
				'Light inside a fibre meets the wall at a big angle, more than the critical angle. So every time, <b>all of it reflects</b> and none leaks out. Reflection after reflection, it follows the fibre round gentle bends.',
				'Now bend the fibre sharply. On the tight curve, the light meets the outer wall at only 32°, less than 42°, and escapes. That is why fibre cables must never be kinked.'
			],
			callout: {
				kind: 'tip',
				text: 'A real fibre is a glass core inside a coat of slightly different glass, the cladding. The light reflects where the two glasses meet, so scratches and dirt on the outside don’t let it leak.'
			},
			changes: [
				'− block',
				'+ fibre with a beam reflecting inside',
				'+ switch: gentle or sharp bend'
			],
			metrics: fibreScene('gentle').metrics,
			interact: {
				kind: 'toggle',
				key: 'bend',
				label: 'Bend',
				value: 'gentle',
				options: [
					{ value: 'gentle', label: 'Gentle bend' },
					{ value: 'sharp', label: 'Sharp bend' }
				]
			},
			scene: fibreScene('gentle').scene,
			live: (v) => fibreScene(String(v.bend) === 'sharp' ? 'sharp' : 'gentle')
		},
		{
			short: 'Light pipes',
			chapter: 'insight',
			title: 'Where total internal reflection is used',
			body: [
				'Doctors use bundles of fibres in an <b>endoscope</b>: some carry light down into your stomach, and others carry the picture back up. Binoculars use glass prisms instead of mirrors. The light meets the inside face at 45°, more than 42°, so all of it reflects and the picture stays bright.',
				'In glass, light travels at $\\frac{3.00 \\times 10^8}{1.50} = 2.00 \\times 10^8$ m/s. A message crosses 1000 km of fibre in 0.005 s, five thousandths of a second.'
			],
			changes: ['− fibre', '+ table of uses', '+ speed of light in a fibre'],
			metrics: { inside: '45° (prism)', outside: 'none: all reflected', crit: '41.8°' },
			scene: {
				entities: {
					uses: table(
						30,
						60,
						[
							['Use', 'How it works'],
							['Internet cables', 'light reflects along glass fibres for thousands of km'],
							['Endoscope', 'fibres carry light into your stomach and the picture back out'],
							['Binoculars', 'light meets a prism face at 45°, more than 42°: all of it reflects'],
							['Diamond', 'trapped light sparkles out of the top faces']
						],
						{ colW: [170, 570], rowH: 52, header: true, size: 16 }
					),
					speed: text(
						400,
						375,
						'In glass, light travels at $2.00 \\times 10^8$ m/s: 1000 km in 0.005 s',
						{ size: 18, tone: 'result' }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light leaving glass or water for air bends <b>away from the normal</b>.</li><li>Beyond the <b>critical angle</b> it can’t get out: <b>all</b> of it reflects. That is total internal reflection.</li><li>$\\sin c = \\frac{1}{n}$: glass 42°, water 49°, diamond 24°.</li><li>It only happens going from a slower material to a faster one (glass → air), never air → glass.</li><li>Optical fibres trap light by total internal reflection, even round gentle bends.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: lenses, curved pieces of glass that bend light to make pictures.'
			},
			changes: ['− table', '+ the fibre and the rule'],
			metrics: fibreScene('gentle').metrics,
			scene: {
				entities: {
					...fibreScene('gentle', false).scene.entities,
					rule: text(400, 40, 'Beyond the critical angle, all the light reflects.', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A clear plastic has a refractive index of 2.0. What is its critical angle, in degrees?',
			answer: 30,
			unit: '°',
			explain: '$\\sin c = \\frac{1}{2.0} = 0.5$, so $c = 30°$.'
		},
		{
			kind: 'choice',
			question:
				'Light in water hits the surface at 60° to the normal. Water’s critical angle is 49°. The light…',
			choices: [
				{ text: 'all reflects back into the water', correct: true },
				{ text: 'escapes into the air' },
				{ text: 'goes along the surface' },
				{ text: 'stops' }
			],
			explain: '60° is more than the critical angle, so total internal reflection happens.'
		},
		{
			kind: 'choice',
			question: 'Can total internal reflection happen for light going from air into glass?',
			choices: [
				{ text: 'Yes, at large angles' },
				{
					text: 'No: it only happens going from a slower material into a faster one',
					correct: true
				},
				{ text: 'Only for red light' },
				{ text: 'Yes, always' }
			],
			explain: 'Going into glass, light bends towards the normal, so it can always get in.'
		}
	]
};

export default lesson;
