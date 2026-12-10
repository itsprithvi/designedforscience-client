import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Schrödinger's cat.
 * No physics kit: the cat is built from a `circle` head, `polygon` ears,
 * body and tail; the box and the chain of parts are `rect`s; the
 * double-slit pattern is a `plot` of a schematic intensity (fringes
 * env·cos² or two humps, not a fitted experiment); the size ladder is a
 * `segment` axis with tick `segment`s; the fridge is stacked `rect`s.
 *
 * Facts used: Schrödinger, 1935 (the cat, meant as an absurd consequence);
 * single-electron double-slit build-up (Tonomura et al., 1989); C60
 * interference (Arndt et al., 1999, 60 atoms); molecules of about 2000
 * atoms (Fein et al., 2019). A 4 kg cat: about 4000 g ÷ ~7 g per mole of
 * atoms × 6 × 10^23 ≈ 3 × 10^26 atoms, "roughly 10^26". Superconducting
 * qubits run at about 0.01 K in dilution fridges.
 * Decoherence slider: a toy model where each bump halves the stripe
 * contrast (said so in the step).
 */

type Entities = Record<string, Entity>;

function tag(id: string, x: number, y: number, w: number, label = 'common idea'): Entities {
	return {
		[id]: rect(x, y, w, 30, { tone: 'error', fill: 0.1, dashed: true, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 15, label, { size: 15, tone: 'error' })
	};
}

/** A simple sitting cat, about 110 wide and 120 tall, feet at (x, y). */
function cat(x: number, y: number, tone: Tone = 'ink', alpha = 1): Entities {
	return {
		catBody: polygon(
			[
				x - 40,
				y,
				x - 46,
				y - 40,
				x - 30,
				y - 70,
				x,
				y - 78,
				x + 28,
				y - 66,
				x + 40,
				y - 36,
				x + 36,
				y
			],
			{ tone, fill: 0.25, width: 2.5, alpha }
		),
		catHead: circle(x - 4, y - 96, 26, { tone, alpha }),
		catE1: polygon([x - 28, y - 108, x - 26, y - 132, x - 10, y - 118], {
			tone,
			fill: 0.25,
			width: 2,
			alpha
		}),
		catE2: polygon([x + 2, y - 118, x + 18, y - 132, x + 20, y - 108], {
			tone,
			fill: 0.25,
			width: 2,
			alpha
		}),
		catTail: polygon([x + 36, y - 6, x + 62, y - 18, x + 70, y - 48], {
			open: true,
			tone,
			width: 3,
			alpha
		})
	};
}

// ── Step 1: the popular picture ─────────────────────────────────────────────
function popular(): Entities {
	return {
		...tag('myth', 40, 28, 150),
		claim: text(470, 43, '“The cat is alive and dead until someone looks.”', { size: 18 }),
		box: rect(60, 120, 300, 250, { width: 3, tone: 'accent', fill: 0.08 }),
		...cat(200, 340),
		alive: text(560, 150, 'alive', { size: 24, tone: 'result' }),
		plus: text(560, 195, 'AND', { size: 18, tone: 'muted' }),
		dead: text(560, 240, 'dead', { size: 24, tone: 'error' }),
		q: text(560, 320, 'until you open the box?', { size: 20, tone: 'unknown' }),
		q2: text(560, 360, 'Does looking decide reality?', { size: 17, tone: 'unknown' })
	};
}

// ── Step 2: Schrödinger's chain ─────────────────────────────────────────────
const CHAIN = ['radioactive', 'detector', 'hammer', 'poison', 'cat'];
const SUBS = ['may decay', 'clicks', 'falls', 'flask breaks', '?'];

function chain(): Entities {
	const out: Entities = {
		box: rect(30, 90, 740, 150, { width: 3, tone: 'accent', fill: 0.06 }),
		boxL: text(400, 70, 'a sealed box, for one hour', { size: 16, tone: 'muted' }),
		s1: text(400, 290, 'An atom can be in a superposition of “decayed” and “not decayed”.', {
			size: 17
		}),
		s2: text(400, 330, 'Follow the rules naively and the cat ends up in one too.', { size: 17 }),
		s3: text(400, 385, 'Schrödinger, 1935: surely that can’t describe a real cat.', {
			size: 18,
			tone: 'accent'
		})
	};
	CHAIN.forEach((name, i) => {
		const x = 50 + i * 145;
		out[`c${i}`] = rect(x, 120, 120, 90, {
			width: 2,
			tone: i === 4 ? 'unknown' : 'ink',
			fill: 0.05
		});
		out[`c${i}N`] = text(x + 60, 150, name, { size: 16 });
		out[`c${i}S`] = text(x + 60, 182, SUBS[i]!, { size: 14, tone: 'muted' });
		if (i < 4) out[`a${i}`] = segment(x + 122, 165, x + 143, 165, { width: 2.5, arrow: 'end' });
	});
	return out;
}

// ── Steps 3 and 5: the double slit ──────────────────────────────────────────
const Q: Frame = { x: 360, y: 90, w: 400, h: 230, xmin: -10, xmax: 10, ymin: 0, ymax: 1.1 };
const env = (x: number) => Math.exp(-(x * x) / 32);
const hump = (x: number, c: number) => Math.exp(-((x - c) ** 2) / 18);

/** Screen pattern with stripe contrast v (1 = full stripes, 0 = two smooth humps). */
function pattern(v: number): number[] {
	return sample(
		Q,
		(x) => {
			const smooth = (hump(x, 1.5) + hump(x, -1.5)) / 2;
			const fringes = env(x) * Math.cos(1.3 * x) ** 2;
			return v * fringes + (1 - v) * smooth;
		},
		400
	);
}

function slits(v: number, detector: boolean, extra: Entities = {}): Entities {
	return {
		src: counter(60, 205, { r: 12, tone: 'blue', text: 'e' }),
		srcL: text(60, 245, 'one electron', { size: 15 }),
		srcL2: text(60, 267, 'at a time', { size: 15 }),
		beam: segment(76, 205, 180, 205, { width: 2.5, arrow: 'end', tone: 'blue' }),
		wT: rect(200, 90, 12, 85, { tone: 'ink', fill: 0.85 }),
		wM: rect(200, 190, 12, 30, { tone: 'ink', fill: 0.85 }),
		wB: rect(200, 235, 12, 85, { tone: 'ink', fill: 0.85 }),
		det: rect(225, 166, 60, 30, { tone: 'error', fill: 0.3, width: 2, alpha: detector ? 1 : 0 }),
		detL: text(222, 145, 'which slit?', {
			size: 15,
			tone: 'error',
			anchor: 'start',
			alpha: detector ? 1 : 0
		}),
		base: segment(360, 320, 760, 320, { width: 2 }),
		pat: plot(Q, pattern(v), { tone: 'accent', width: 2.5 }),
		patL: text(560, 350, 'where electrons land on the screen', { size: 15, tone: 'muted' }),
		...extra
	};
}

function whichPath(mode: string) {
	const on = mode === 'on';
	return {
		scene: {
			entities: slits(on ? 0 : 1, on, {
				note: text(
					400,
					400,
					on ? 'a record of the path: stripes gone' : 'no record of the path: stripes',
					{ size: 18, tone: on ? 'error' : 'result' }
				)
			})
		},
		metrics: { vis: on ? '0%' : '100%' }
	};
}

function bumps(raw: number) {
	const n = Math.min(6, Math.max(0, Math.round(raw)));
	const v = 0.5 ** n;
	const out: Entities = {};
	for (let i = 0; i < 6; i++) {
		const shown = i < n;
		out[`air${i}`] = counter(240 + (i % 3) * 34, 120 + Math.floor(i / 3) * 190, {
			r: 7,
			tone: 'muted',
			alpha: shown ? 1 : 0
		});
	}
	return {
		scene: {
			entities: slits(v, false, {
				...out,
				note: text(
					400,
					400,
					`${n} ${n === 1 ? 'bump' : 'bumps'}: stripes at ${Math.round(v * 100)}% contrast`,
					{
						size: 18,
						tone: n >= 4 ? 'error' : 'ink'
					}
				)
			})
		},
		metrics: { vis: `${Math.round(v * 100)}%` }
	};
}

// ── Step 4: how big has superposition been seen? ────────────────────────────
const X0 = 70;
const PERDEC = 25; // scene units per power of ten

function ladder(): Entities {
	const at = (p: number) => X0 + p * PERDEC;
	const out: Entities = {
		axis: segment(X0, 250, at(27), 250, { width: 2.5 }),
		axL: text(400, 300, 'number of atoms or particles (each tick: × 100 000)', {
			size: 15,
			tone: 'muted'
		}),
		seen: rect(X0, 236, at(3.3) - X0, 28, { tone: 'result', fill: 0.35, width: 0 }),
		gap: rect(at(3.3), 236, at(26) - at(3.3), 28, {
			tone: 'unknown',
			fill: 0.12,
			width: 1.5,
			dashed: true
		}),
		gapL: text(at(15), 215, 'not seen so far', { size: 16, tone: 'unknown' }),
		pE: counter(at(0), 250, { r: 9, tone: 'blue' }),
		pEL: text(at(0) + 10, 170, 'electrons', { size: 15, tone: 'blue', anchor: 'start' }),
		pC: counter(at(1.78), 250, { r: 9, tone: 'teal' }),
		pCL: text(at(1.78) + 10, 120, '60-atom molecule (1999)', {
			size: 15,
			tone: 'teal',
			anchor: 'start'
		}),
		pCs: segment(at(1.78), 238, at(1.78), 132, { width: 1.5, tone: 'teal', dashed: true }),
		pM: counter(at(3.3), 250, { r: 9, tone: 'result' }),
		pML: text(at(3.3) + 10, 345, '~2000-atom molecules (2019)', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		pMs: segment(at(3.3), 262, at(3.3), 333, { width: 1.5, tone: 'result', dashed: true }),
		pK: counter(at(26), 250, { r: 12, tone: 'error' }),
		pKL: text(at(26), 345, 'a cat: ~$10^{26}$', { size: 16, tone: 'error', anchor: 'end' }),
		pKs: segment(at(26), 264, at(26), 330, { width: 1.5, tone: 'error', dashed: true }),
		seenL: text(X0, 400, 'interference seen', { size: 15, tone: 'result', anchor: 'start' })
	};
	for (let p = 0; p <= 25; p += 5) {
		out[`t${p}`] = segment(at(p), 244, at(p), 256, { width: 2 });
		out[`tl${p}`] = text(at(p), 275, `$10^{${p}}$`, { size: 14, tone: 'muted' });
	}
	return out;
}

// ── Step 6: a quantum computer's fridge ─────────────────────────────────────
function fridge(): Entities {
	const stages: [string, number][] = [
		['300 K', 220],
		['4 K', 160],
		['0.01 K', 100]
	];
	const out: Entities = {
		chip: rect(115, 340, 90, 22, { tone: 'blue', fill: 0.6, width: 2 }),
		chipL: text(160, 385, 'qubit chip', { size: 15, tone: 'blue' }),
		coldL: text(160, 410, 'colder at each stage', { size: 15, tone: 'muted' }),
		info: panel(
			350,
			80,
			425,
			[
				'qubits hold superpositions on purpose',
				'any stray bump decoheres them',
				'so: cooled to about 0.01 K, shielded',
				'superpositions still last only',
				'about a millisecond or less'
			],
			{ title: 'A superconducting quantum computer', size: 16, lineH: 44, highlight: 2 }
		)
	};
	stages.forEach(([temp, w], i) => {
		const y = 70 + i * 90;
		out[`st${i}`] = rect(160 - w / 2, y, w, 14, { tone: 'muted', fill: 0.5, width: 1.5 });
		out[`st${i}L`] = text(278, y + 7, temp, {
			size: 15,
			anchor: 'start',
			tone: i === 2 ? 'blue' : 'ink'
		});
	});
	out.rod1 = segment(110, 84, 110, 340, { width: 2, tone: 'muted' });
	out.rod2 = segment(210, 84, 210, 340, { width: 2, tone: 'muted' });
	return out;
}

// ── Step 7: myth vs physics ─────────────────────────────────────────────────
function mythVsPhysics(): Entities {
	return {
		...tag('myth', 40, 40, 150),
		mythP: panel(
			40,
			85,
			340,
			[
				'the cat is literally half dead',
				'a human looking makes it real',
				'quantum = everything is fuzzy'
			],
			{ title: 'The myth', size: 16, lineH: 44 }
		),
		cross1: segment(60, 141, 360, 141, { width: 2, tone: 'error', alpha: 0.6 }),
		cross2: segment(60, 185, 360, 185, { width: 2, tone: 'error', alpha: 0.6 }),
		cross3: segment(60, 229, 360, 229, { width: 2, tone: 'error', alpha: 0.6 }),
		...tag('real', 420, 40, 190, 'what physics says'),
		realP: panel(
			420,
			85,
			355,
			[
				'small things: real superpositions',
				'big warm things: decohere very fast',
				'any record counts, not just eyes',
				'interpretations still differ'
			],
			{ title: 'Superposition', size: 16, lineH: 44, highlight: 1 }
		),
		bottom: text(400, 360, 'Schrödinger’s cat is a warning sign, not a description of cats.', {
			size: 17
		})
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		box: rect(40, 150, 260, 230, { width: 3, tone: 'accent', fill: 0.08 }),
		...cat(170, 360),
		rules: panel(
			340,
			90,
			435,
			[
				'the cat was meant to sound absurd',
				'small things really are in superpositions',
				'surroundings hide it for big things',
				'what “really” happens: still debated'
			],
			{ title: 'Schrödinger’s cat', size: 16, lineH: 46, highlight: 2 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['youngs-double-slit', 'matter-waves', 'wavefunction'],
	lesson: {
		id: 'schrodingers-cat',
		title: 'Schrödinger’s cat: a warning, not a zombie',
		summary:
			'The famous cat is not “alive and dead until you look”. Schrödinger meant it to show how absurd that idea sounds, and the real story of why big things never look quantum is better.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what Schrödinger meant the cat to show', step: 2 },
			{ text: 'See that small things really are in superpositions', step: 3 },
			{ text: 'Explain why big warm objects never show it (decoherence)', step: 5 },
			{ text: 'Spot the “looking decides reality” myth', step: 7 }
		],
		metrics: [{ key: 'vis', label: 'Stripe contrast' }],
		steps: [
			{
				short: 'Alive and dead?',
				chapter: 'problem',
				title: 'Is the cat really alive and dead at once?',
				body: [
					'A cat sits in a sealed box. Popular science says that, until someone opens the box, <b>Schrödinger’s cat</b> is both alive and dead, and that the act of looking decides which.',
					'Is that what quantum physics claims? Does a human glance really create reality?'
				],
				changes: ['+ the common idea', '+ a cat in a box'],
				metrics: { vis: '?' },
				scene: { entities: popular() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Schrödinger was making a point against it',
				body: [
					'In 1935 Erwin Schrödinger imagined a chain: a speck of radioactive material, a detector, a hammer, a flask of poison, a cat. In one hour there is a 50% chance that one of its atoms decays.',
					'<b>He invented the cat to show how strange it seems to apply quantum superposition to an everyday object, not to claim cats can be half dead.</b> A superposition is a combination of possibilities that can interfere with each other.'
				],
				changes: ['− the cat', '+ Schrödinger’s chain'],
				metrics: { vis: '?' },
				scene: { entities: chain() }
			},
			{
				short: 'Small things do it',
				chapter: 'explore',
				title: 'Superposition is real for small things',
				body: [
					'Fire electrons one at a time at two slits. Dot by dot, <b>stripes</b> build up on the screen: each electron’s wave went through both slits and interfered with itself.',
					'Now switch on a detector that records which slit each electron used. The stripes vanish. No person needs to read the record; it only has to exist.'
				],
				callout: {
					kind: 'insight',
					text: 'The stripes are the evidence for superposition. Without interference, you can’t tell a superposition from plain “one or the other”.'
				},
				changes: ['− the chain', '+ two slits and a screen', '+ detector toggle'],
				metrics: whichPath('off').metrics,
				interact: {
					kind: 'toggle',
					key: 'det',
					label: 'Which-slit detector',
					value: 'off',
					options: [
						{ value: 'off', label: 'Off' },
						{ value: 'on', label: 'On' }
					]
				},
				scene: whichPath('off').scene,
				live: (vars) => whichPath(String(vars.det))
			},
			{
				short: 'How big?',
				chapter: 'explore',
				title: 'From electrons to molecules, but not cats',
				body: [
					'Interference has been seen with electrons, with 60-atom carbon molecules (1999) and with molecules of about 2000 atoms (2019).',
					'A cat has <b>roughly $10^{26}$ atoms</b>. That is more than twenty powers of ten beyond anything tested. Nothing has been seen to stop superposition, so why do big things never show it?'
				],
				changes: ['− the slits', '+ a ladder of sizes'],
				metrics: { vis: '—' },
				scene: { entities: ladder() }
			},
			{
				short: 'Decoherence',
				chapter: 'derive',
				title: 'The surroundings keep taking notes',
				body: [
					'Every air molecule or bit of light that bounces off an object carries away a little information about where it is: a record, like the detector. Drag the slider to add bumps.',
					'In this toy picture each bump halves the stripes’ contrast. A warm cat is hit by trillions of molecules every tiny fraction of a second, so its interference is gone almost instantly. This is called <b>decoherence</b>.'
				],
				changes: ['− the size ladder', '+ the slits again', '+ bumps slider'],
				metrics: bumps(0).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'b', label: 'Bumps from the surroundings', min: 0, max: 6, step: 1, value: 0 }
					]
				},
				scene: bumps(0).scene,
				live: (vars) => bumps(Number(vars.b) || 0)
			},
			{
				short: 'Where you meet it',
				chapter: 'insight',
				title: 'Quantum computers fight decoherence',
				body: [
					'A quantum computer needs its qubits to stay in superpositions. So superconducting qubits are cooled to about <b>0.01 K</b>, a hundredth of a degree above absolute zero, and shielded from stray light and vibration.',
					'Even so, their superpositions last from tens of microseconds to, at best, around a millisecond before the surroundings wipe them out. Keeping big things quantum is hard; that is the cat’s real lesson.'
				],
				changes: ['− the slits', '+ a quantum computer’s fridge'],
				metrics: { vis: '—' },
				scene: { entities: fridge() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'No half-dead cats, no magic glances',
				body: [
					'Quantum physics does not say the cat is literally half dead. In mainstream accounts the detector’s click is already a record, long before anyone opens the box.',
					'What happens after that is where <b>interpretations differ</b>. Some say one outcome becomes real; many-worlds says all outcomes continue but can no longer interfere; others change the equations. Decoherence explains why we never see a cat interfere, but on its own it does not explain why we see one particular outcome; that is the part the interpretations disagree about.'
				],
				callout: {
					kind: 'warn',
					text: 'Two myths in one: “the cat really is alive and dead” and “a conscious observer makes reality”. Very few physicists hold the second view; a detector, an air molecule or a photon is enough to leave a record.'
				},
				changes: ['− the fridge', '+ the myth', '+ what physics says'],
				metrics: { vis: '—' },
				scene: { entities: mythVsPhysics() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Schrödinger invented the cat (1935) to show how odd superposition looks when applied to everyday things.</li><li>Small things really are in superpositions: interference stripes prove it, from electrons to 2000-atom molecules.</li><li>Big warm objects are constantly “recorded” by their surroundings, so their interference vanishes almost instantly (decoherence).</li><li>No human observer is needed, and physicists still disagree about the deepest interpretation.</li></ul>'
				],
				changes: ['− the myth', '+ the rules'],
				metrics: { vis: '—' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'What did Schrödinger want his cat to show?',
				choices: [
					{ text: 'That cats really can be alive and dead at once.' },
					{
						text: 'That applying superposition to an everyday object gives a result that seems absurd.',
						correct: true
					},
					{ text: 'That a human looking is what makes things real.' },
					{ text: 'That radioactive atoms are dangerous to pets.' }
				],
				explain:
					'He meant the cat as a reductio: a sign that something about applying quantum rules to big objects needed explaining.'
			},
			{
				kind: 'choice',
				question:
					'Electrons go through two slits one at a time. What happens when a detector records which slit each one uses?',
				choices: [
					{ text: 'The stripes get sharper.' },
					{ text: 'Nothing changes unless a person reads the detector.' },
					{ text: 'The interference stripes disappear.', correct: true }
				],
				explain:
					'Any record of the path, read or not, destroys the interference, which is the same effect that hides superposition in big objects.'
			},
			{
				kind: 'choice',
				question: 'Why do we never see a cat, or a cup, in a superposition?',
				choices: [
					{
						text: 'Its surroundings constantly record where it is, wiping out interference almost instantly.',
						correct: true
					},
					{ text: 'Quantum rules switch off above a certain size.' },
					{ text: 'Big things are always being watched by people.' },
					{ text: 'Superposition only works for electrons.' }
				],
				explain:
					'Decoherence, not a size limit, hides superposition in big warm objects; molecules of thousands of atoms still interfere when kept isolated.'
			}
		]
	}
};

export default study;
