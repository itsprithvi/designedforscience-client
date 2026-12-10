import type { Entity } from '@dfs/engine';
import { circle, counter, panel, rect, segment, text, type TextEntity } from '@dfs/kit-math-2d';
import { atom, orbital } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: what an atom looks like.
 *
 * Built from generic shapes: the electron cloud is ~170 small counters
 * (a hydrogen 1s cloud: 3D distances drawn from r² e^(−2r/a0), i.e. a
 * Gamma(3, a0/2) distribution, random directions, projected onto the page;
 * fixed seed), the gold-foil set-up is rects and segments, the "you vs your
 * nuclei" picture is a rect and a dot.
 *
 * Numbers (checked by hand):
 * - 1s: the electron is inside 2.66 a0 about 90 % of the time
 *   (1 − e^−x (1 + x + x²/2) = 0.9 at x = 2r/a0 = 5.32).
 * - Atom vs nucleus: hydrogen 53 pm / 0.84 fm ≈ 63 000; carbon about 70 pm /
 *   2.7 fm ≈ 26 000; gold about 144 pm / 7 fm ≈ 20 000. "Roughly 10 000 to
 *   100 000 times wider"; the zoom picture uses 30 000. Marble 1.5 cm ×
 *   30 000 = 450 m: a big stadium, a few hundred metres.
 * - Gold foil: Geiger and Marsden (1909), explained by Rutherford (1911);
 *   only a tiny fraction bounced back, of the order of 1 in 10 000.
 * - You without the empty space: 70 kg ÷ 2.3 × 10^17 kg/m³ (nuclear density)
 *   = 3.0 × 10^−16 m³, a sphere (6V/π)^(1/3) = 8.3 × 10^−6 m ≈ 8 µm across.
 *   Electrons are about 1/1836 of a nucleon's mass, so nuclei hold over
 *   99.9 % of your mass.
 */

type Entities = Record<string, Entity>;

/** Seeded random numbers (mulberry32) so the cloud is the same every time. */
function rng(seed: number) {
	let a = seed;
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Points of a 1s cloud (offsets from the nucleus) with Bohr radius a0 (scene units). */
function cloudPoints(n: number, a0: number, maxR: number, seed = 7): [number, number][] {
	const r = rng(seed);
	const out: [number, number][] = [];
	while (out.length < n) {
		const d = -(a0 / 2) * (Math.log(r() + 1e-9) + Math.log(r() + 1e-9) + Math.log(r() + 1e-9));
		const z = 2 * r() - 1;
		const phi = 2 * Math.PI * r();
		const s = Math.sqrt(1 - z * z);
		const x = d * s * Math.cos(phi);
		const y = d * s * Math.sin(phi);
		if (Math.hypot(x, y) <= maxR) out.push([x, y]);
	}
	return out;
}

const CLOUD = cloudPoints(170, 1, 3.8);

/** The cloud as counters `${id}0…`, centred on (cx, cy), Bohr radius a0. */
function cloud(id: string, cx: number, cy: number, a0: number, alpha = 1): Entities {
	const out: Entities = {};
	CLOUD.forEach(([x, y], i) => {
		out[`${id}${i}`] = counter(cx + x * a0, cy + y * a0, {
			r: 2.6,
			tone: 'blue',
			opacity: 0.55,
			alpha
		});
	});
	return out;
}

/** Several lines of text, ids `${id}0…`, starting at y and `gap` apart. */
function lines(
	id: string,
	x: number,
	y: number,
	rows: string[],
	o: Partial<TextEntity> = {},
	gap = 22
): Entities {
	const out: Entities = {};
	rows.forEach((r, i) => {
		out[`${id}${i}`] = text(x, y + gap * i, r, { size: 16, ...o });
	});
	return out;
}

function tag(x: number, y: number): Entities {
	return {
		tagBox: rect(x, y, 170, 34, { tone: 'error', fill: 0.12, width: 2 }),
		tagText: text(x + 85, y + 17, 'COMMON IDEA', { size: 16, tone: 'error' })
	};
}

// ── Step 1: the two popular pictures ────────────────────────────────────────
function myth(): Entities {
	return {
		...tag(40, 30),
		solar: atom(210, 215, [2, 6], { r0: 60, gap: 45, nucleusR: 20, nucleus: '+', spin: 15 }),
		solarL: text(210, 360, '“Electrons orbit like planets”', { size: 18, tone: 'error', w: 300 }),
		ball: circle(590, 215, 100, { tone: 'muted', filled: true }),
		ballL: text(590, 360, '“A solid little ball”', { size: 18, tone: 'error', w: 300 }),
		or: text(400, 215, 'or', { size: 22, bold: false })
	};
}

// ── Step 2: nucleus and cloud ───────────────────────────────────────────────
function insight(): Entities {
	return {
		...cloud('c', 400, 215, 42),
		nuc: circle(400, 215, 2.5, { tone: 'accent', filled: true }),
		...lines('nucL', 660, 80, ['nucleus: the dot', 'in the middle,', 'drawn far too big'], {
			tone: 'accent'
		}),
		nucA: segment(610, 140, 408, 208, { arrow: 'end', width: 2, tone: 'accent' }),
		...lines(
			'cloudL',
			130,
			320,
			['electron cloud:', 'where an electron', 'is likely to be found'],
			{
				tone: 'blue'
			}
		),
		cap: text(400, 412, 'Nearly all the volume is cloud; nearly all the mass is nucleus.', {
			size: 17
		})
	};
}

// ── Step 3: gold foil ───────────────────────────────────────────────────────
const TRACK_Y = Array.from({ length: 9 }, (_, i) => 85 + 32 * i);

function foil(seen: boolean): Entities {
	const out: Entities = {
		src: rect(30, 196, 70, 50, { tone: 'muted', fill: 0.5, width: 2 }),
		...lines('srcL', 65, 268, ['alpha', 'source'], { size: 15 }, 20),
		gold: rect(400, 60, 12, 300, { tone: 'given', fill: 0.7, width: 2 }),
		goldL: text(406, 382, 'thin gold foil', { size: 16 }),
		cap: text(
			400,
			30,
			seen
				? 'Seen: most went straight through; a very few bounced back'
				: 'Expected (plum-pudding model): all pass, barely bent',
			{ size: 18, w: 720, tone: seen ? 'accent' : 'ink' }
		)
	};
	TRACK_Y.forEach((y, i) => {
		out[`in${i}`] = segment(110, y, 400, y, { width: 2, tone: 'blue' });
		let x2 = 740;
		let y2 = y + (i - 4) * 4;
		let x1 = 412;
		if (seen) {
			y2 = y;
			if (i === 2) [x2, y2] = [690, 60];
			if (i === 6) [x1, x2, y2] = [400, 160, 350];
		}
		out[`out${i}`] = segment(x1, y, x2, y2, {
			width: 2,
			tone: seen && (i === 2 || i === 6) ? 'error' : 'blue',
			arrow: 'end'
		});
	});
	return out;
}

// ── Step 4: zoom in on the nucleus ──────────────────────────────────────────
const EDGE0 = 2.66 * 30; // 90 % boundary at zoom ×1 (a0 = 30)
const RATIO = 30000;

function zoom(k: number) {
	const z = 10 ** k;
	const edge = EDGE0 * z;
	const nucR = edge / RATIO;
	const away = 10 ** Math.round(Math.log10(edge / 720)); // 1, 10, 100, 1000
	const out: Entities = {
		view: rect(40, 60, 720, 300, { tone: 'blue', fill: k === 0 ? 0 : 0.08, width: 2 }),
		...cloud('c', 400, 210, 30, k === 0 ? 1 : 0),
		edge: circle(400, 210, EDGE0, { tone: 'blue', dashed: true, alpha: k === 0 ? 1 : 0 }),
		nuc: circle(400, 210, Math.max(1, nucR), { tone: 'accent', filled: true }),
		nucL: text(
			400,
			85,
			nucR < 1
				? 'nucleus: still far smaller than the dot drawn here'
				: 'now you can see the nucleus',
			{ size: 17, tone: 'accent', w: 600 }
		),
		zoomL: text(400, 385, `zoom: ×${z.toLocaleString('en-US')}`, { size: 20 }),
		edgeL: text(
			400,
			415,
			k === 0
				? 'the whole atom fits on the screen'
				: `its edge is now about ${away.toLocaleString('en-US')} screen-width${away === 1 ? '' : 's'} away`,
			{ size: 17, bold: false, w: 720 }
		)
	};
	if (k > 0)
		out.inside = text(400, 300, 'you are inside the electron cloud', { size: 17, tone: 'blue' });
	return { scene: { entities: out } };
}

// ── Step 5: orbit vs orbital ────────────────────────────────────────────────
function orbitView(cloudy: boolean): Entities {
	const a0 = 40;
	return {
		bohr: atom(230, 220, [1], {
			r0: a0,
			nucleusR: 10,
			nucleus: '',
			spin: 30,
			alpha: cloudy ? 0 : 1
		}),
		...cloud('c', 230, 220, a0, cloudy ? 1 : 0),
		nuc: circle(230, 220, 4, { tone: 'accent', filled: true }),
		ring: circle(230, 220, 2.66 * a0, { tone: 'ink', dashed: true, alpha: cloudy ? 1 : 0 }),
		leftL: text(
			230,
			394,
			cloudy ? 'Orbital: inside the dashed circle' : 'Orbit: a fixed path, like a planet',
			{
				size: 16,
				tone: cloudy ? 'blue' : 'error'
			}
		),
		leftL2: text(230, 416, 'about 90 % of the time', {
			size: 16,
			tone: 'blue',
			alpha: cloudy ? 1 : 0
		}),
		p: orbital(615, 190, 'px', { r: 70, alpha: cloudy ? 1 : 0 }),
		pL: text(615, 300, 'a p orbital: another shape', { size: 16, alpha: cloudy ? 1 : 0 }),
		bohrP: panel(450, 100, 320, ['✓ gets hydrogen’s energy levels', '✗ electrons on fixed paths'], {
			title: 'Bohr model, 1913',
			size: 18,
			alpha: cloudy ? 0 : 1
		})
	};
}

// ── Step 6: you, without the empty space ────────────────────────────────────
function speck(): Entities {
	return {
		you: rect(70, 100, 230, 230, { tone: 'blue', fill: 0.15, width: 2 }),
		youL: text(185, 215, 'you: about 70 litres', { size: 18 }),
		arrow: segment(320, 215, 500, 215, { arrow: 'end', width: 3 }),
		...lines('arrowL', 410, 170, ['squeeze out', 'the empty space'], { bold: false }),
		lens: circle(600, 215, 45, { tone: 'muted', dashed: true }),
		dot: circle(600, 215, 1.5, { tone: 'accent', filled: true }),
		...lines('dotL', 600, 290, ['all your nuclei:', 'a speck about', '8 micrometres across'], {
			tone: 'accent'
		}),
		mass: text(400, 395, 'That speck still holds more than 99.9 % of your mass.', {
			size: 18,
			w: 700
		})
	};
}

// ── Step 7: two clouds push apart ───────────────────────────────────────────
function push(): Entities {
	return {
		...cloud('a', 250, 220, 28),
		...cloud('b', 550, 220, 28),
		na: circle(250, 220, 3, { tone: 'accent', filled: true }),
		nb: circle(550, 220, 3, { tone: 'accent', filled: true }),
		pa: segment(370, 220, 300, 220, { arrow: 'end', width: 3, tone: 'error' }),
		pb: segment(430, 220, 500, 220, { arrow: 'end', width: 3, tone: 'error' }),
		pL: text(400, 60, 'Neighbouring electron clouds push each other away', { size: 18, w: 600 }),
		cap: text(400, 395, 'That is why a mostly empty chair still holds you up.', {
			size: 18,
			w: 600
		})
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['history-of-the-atom', 'protons-neutrons-electrons', 'orbitals'],
	lesson: {
		id: 'atom-model',
		title: 'The atom: not a tiny solar system',
		summary:
			'Forget the logo with electrons circling like planets. A real atom is almost entirely empty space around a tiny, heavy nucleus, wrapped in a cloud of likely places.',
		level: 'intermediate',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Describe the atom as a tiny nucleus in an electron cloud', step: 2 },
			{ text: 'Explain what the gold-foil experiment showed', step: 3 },
			{ text: 'Tell an orbit from an orbital', step: 5 },
			{ text: 'Explain why mostly empty atoms still feel solid', step: 7 }
		],
		metrics: [],
		steps: [
			{
				short: 'Two pictures',
				chapter: 'problem',
				title: 'What does an atom look like?',
				body: [
					'Ask people to draw an atom and you usually get one of two pictures. One is a <b>tiny solar system</b>: electrons circling a centre on neat paths, like planets round the Sun. The other is a <b>solid little ball</b>, like a marble.',
					'Both are common ideas. Which one is right?'
				],
				changes: ['+ a "solar system" atom', '+ a solid ball', '+ the common idea'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'A tiny nucleus in a cloud',
				body: [
					'<b>An atom is almost all empty space: a tiny, dense nucleus surrounded by a cloud of places where its electrons are likely to be found.</b>',
					'The nucleus holds the protons and neutrons, and nearly all the mass. The electrons are not on paths. Each dot here is a place where an electron could be found if you looked; where the dots crowd, it is more likely.'
				],
				callout: {
					kind: 'insight',
					text: 'Neither picture from step 1 is right: there are no planet-like paths, and there is no solid surface.'
				},
				changes: ['− the two pictures', '+ a nucleus', '+ an electron cloud'],
				scene: { entities: insight() }
			},
			{
				short: 'Gold foil',
				chapter: 'derive',
				title: 'Shooting at gold foil',
				body: [
					'In 1909 Hans Geiger and Ernest Marsden fired alpha particles (tiny, fast, positively charged particles) at a gold foil thinner than a hair. At the time, the favourite model was Thomson’s “plum pudding”: positive charge spread through the atom, which should bend alpha particles only slightly.',
					'Switch between what was expected and what was seen. <b>Most went straight through</b>, so the atom is mostly empty. A very few, of the order of 1 in 10 000, bounced back. In 1911 Ernest Rutherford explained why: all the positive charge and nearly all the mass sit in a tiny nucleus.'
				],
				changes: ['− the cloud', '+ the gold-foil set-up', '+ toggle: expected or seen'],
				interact: {
					kind: 'toggle',
					key: 'view',
					label: 'Alpha particles',
					value: 'expected',
					options: [
						{ value: 'expected', label: 'Expected' },
						{ value: 'seen', label: 'Seen' }
					]
				},
				scene: { entities: foil(false) },
				live: (v) => ({ scene: { entities: foil(String(v.view) === 'seen') } })
			},
			{
				short: 'How empty?',
				chapter: 'explore',
				title: 'Zoom in to find the nucleus',
				body: [
					'Drag the slider to zoom in, ten times closer each step. An atom is roughly 10 000 to 100 000 times wider than its nucleus, depending on the element; this picture uses 30 000.',
					'If the nucleus were a marble, the whole atom would be <b>about the size of a big stadium</b>, a few hundred metres across, and almost all of it would be the thin electron cloud.'
				],
				changes: ['− the foil', '+ an atom in a viewing window', '+ slider: zoom'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'zoom', label: 'Zoom (powers of 10)', min: 0, max: 4, step: 1, value: 0 }
					]
				},
				scene: zoom(0).scene,
				live: (v) => zoom(Math.max(0, Math.min(4, Math.round(Number(v.zoom)))))
			},
			{
				short: 'Orbit or orbital?',
				chapter: 'explore',
				title: 'Electrons have regions, not paths',
				body: [
					'In 1913 Niels Bohr drew electrons on circular orbits. His model explained the energy levels of hydrogen, but the paths are wrong: an electron does not have a track you could follow.',
					'Today we use <b>orbitals</b>: regions where an electron is likely to be found. Switch between the two. For hydrogen in its lowest energy level the cloud is a fuzzy ball, densest near the nucleus; other orbitals have other shapes, such as the dumbbell-shaped p orbital.'
				],
				callout: {
					kind: 'tip',
					text: 'Shell diagrams (2, 8, 8) are still a useful model for counting electrons. Just don’t read the circles as paths.'
				},
				changes: ['− the zoom', '+ a hydrogen atom', '+ toggle: orbit or orbital'],
				interact: {
					kind: 'toggle',
					key: 'model',
					label: 'Picture',
					value: 'orbit',
					options: [
						{ value: 'orbit', label: 'Orbit' },
						{ value: 'orbital', label: 'Orbital' }
					]
				},
				scene: { entities: orbitView(false) },
				live: (v) => ({ scene: { entities: orbitView(String(v.model) === 'orbital') } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'You are mostly empty space',
				body: [
					'Your body takes up about 70 litres. Squeeze all the empty space out of every one of its atoms, packing the nuclei together, and you would be <b>a speck about 8 micrometres across</b>, about the width of a red blood cell.',
					'That speck would still weigh about as much as you do, because the nuclei hold more than 99.9 % of your mass.'
				],
				changes: ['− the hydrogen atom', '+ your volume', '+ your nuclei, squeezed together'],
				scene: { entities: speck() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Mostly empty, yet solid',
				body: [
					'“Mostly empty space” does not mean you could walk through a wall. Squeeze two atoms together and their electron clouds would have to overlap. A quantum rule, the Pauli exclusion principle (no two electrons can share the same state), makes that overlap cost a lot of energy; together with the electric forces between the charges, this makes the atoms push back. Without that rule, matter would not resist being squeezed. That push is what you feel when you touch something solid.'
				],
				callout: {
					kind: 'warn',
					text: 'An atom is not a tiny solar system and not a solid ball. And a second mix-up: “empty space” does not mean the electron is a tiny planet in a vacuum; it means we can only say where the electron is likely to be found: a cloud of chances, not a path and not a smear of matter.'
				},
				changes: ['− you and the speck', '+ two atoms pushing apart'],
				scene: { entities: push() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>An atom is a tiny, dense nucleus inside a much bigger electron cloud: almost all empty space.</li><li>Gold foil showed it: most alpha particles passed straight through, a very few bounced back.</li><li>Electrons are not on orbits like planets; orbitals are regions where they are likely to be found.</li><li>Atoms still feel solid, because their electron clouds push each other away.</li></ul>'
				],
				changes: ['− the two atoms', '+ the nucleus and its cloud'],
				scene: { entities: insight() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Which picture of an atom is closest to how chemists see it today?',
				choices: [
					{ text: 'Electrons circling the nucleus on fixed paths, like planets' },
					{
						text: 'A tiny, heavy nucleus inside a cloud of likely places for electrons',
						correct: true
					},
					{ text: 'A hard, solid ball with no inside' }
				],
				explain:
					'Electrons have no planet-like paths, and there is no solid surface: an atom is a tiny nucleus inside an electron cloud.'
			},
			{
				kind: 'choice',
				question:
					'In the gold-foil experiment most alpha particles went straight through. What did that show?',
				choices: [
					{ text: 'An atom is mostly empty space', correct: true },
					{ text: 'Gold atoms are soft, so the particles pushed through them' },
					{ text: 'Alpha particles are smaller than electrons' },
					{ text: 'The foil was not really there' }
				],
				explain:
					'Nothing got in the way of most particles, so most of each atom is empty; the rare bounce-backs revealed a tiny, dense nucleus.'
			},
			{
				kind: 'choice',
				question:
					'If an atom’s nucleus were the size of a marble, the whole atom would be roughly the size of…',
				choices: [
					{ text: 'a pea' },
					{ text: 'a football' },
					{ text: 'a car' },
					{ text: 'a big stadium', correct: true }
				],
				explain:
					'An atom is roughly 10 000 to 100 000 times wider than its nucleus, so a 1.5 cm marble becomes hundreds of metres.'
			}
		]
	}
};

export default study;
