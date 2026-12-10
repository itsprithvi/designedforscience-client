import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, proteins.
 * Amino acid: central carbon with H, an amino group, a carboxyl group and an
 * R group; 20 kinds in proteins (glycine R = H, alanine R = CH3). Peptide
 * bond by condensation (–CO–NH–). Primary to quaternary structure. RuBisCO in
 * plants is 8 large + 8 small subunits (L8S8), and is often called the most
 * abundant protein on Earth (Campbell). Ovalbumin is the main egg-white
 * protein. Humans must get 9 amino acids from food. Pulses are roughly a
 * fifth to a quarter protein by dry weight. Every drawing here is built from
 * generic circles, polygons, segments and text.
 */

type Entities = Record<string, Entity>;

// ── Step 1: the egg ─────────────────────────────────────────────────────────
function blob(cx: number, cy: number, r: number, wob: number, n = 18): number[] {
	const pts: number[] = [];
	for (let k = 0; k < n; k++) {
		const a = (k / n) * 2 * Math.PI;
		const rr = r * (1 + wob * Math.sin(3 * a) + wob * 0.6 * Math.cos(5 * a));
		pts.push(cx + rr * Math.cos(a), cy + rr * 0.8 * Math.sin(a));
	}
	return pts;
}

function eggs(cooked: boolean): Entities {
	return {
		panA: circle(220, 220, 135, { tone: 'muted' }),
		whiteA: polygon(blob(220, 220, 95, 0.08), { tone: 'blue', fill: 0.06, dashed: true }),
		yolkA: circle(235, 210, 34, { tone: 'given', filled: true }),
		aL: text(220, 385, 'raw: clear, runny', { size: 17 }),
		panB: circle(580, 220, 135, { tone: 'muted' }),
		whiteB: polygon(blob(580, 220, 95, 0.08), { tone: 'muted', fill: 0.4 }),
		yolkB: circle(595, 210, 34, { tone: 'given', filled: true }),
		bL: text(580, 385, cooked ? 'heated: chains unfolded and tangled' : 'cooked: white, solid', {
			size: 17
		}),
		arrow: segment(370, 220, 430, 220, { arrow: 'end', width: 3, tone: 'error' }),
		heat: text(400, 190, 'heat', { size: 16, tone: 'error' }),
		...(cooked
			? {}
			: { q: text(400, 50, 'why doesn’t it turn clear again?', { size: 19, tone: 'unknown' }) })
	};
}

// ── Step 2: one amino acid ──────────────────────────────────────────────────
function aminoAcid(cx = 400, cy = 215, big = true): Entities {
	const d = big ? 110 : 80;
	const box = (id: string, x: number, y: number, w: number, tone: Tone, t: string): Entities => ({
		[`${id}Box`]: rect(x - w / 2, y - 22, w, 44, { tone, fill: 0.2 }),
		[`${id}T`]: text(x, y, t, { size: 18, tone })
	});
	return {
		...box('n', cx - d, cy, 76, 'blue', 'H₂N'),
		...box('c', cx + d, cy, 90, 'error', 'COOH'),
		...box('r', cx, cy + 95, 56, 'unknown', 'R'),
		cC: text(cx, cy, 'C', { size: 22 }),
		hT: text(cx, cy - 80, 'H', { size: 20 }),
		bn: segment(cx - d + 38, cy, cx - 14, cy, { width: 2.5 }),
		bc: segment(cx + 14, cy, cx + d - 45, cy, { width: 2.5 }),
		bh: segment(cx, cy - 14, cx, cy - 64, { width: 2.5 }),
		br: segment(cx, cy + 14, cx, cy + 73, { width: 2.5 })
	};
}

function oneAmino(): Entities {
	return {
		...aminoAcid(),
		nL: text(290, 160, 'amino group', { size: 16, tone: 'blue' }),
		cL: text(510, 160, 'carboxyl (acid) group', { size: 16, tone: 'error' }),
		rL: text(400, 375, 'R group: different in each of the 20 kinds', { size: 16, tone: 'unknown' }),
		ex: text(400, 405, 'glycine: R = H     alanine: R = CH₃', { size: 15, bold: false })
	};
}

// ── Step 3: the peptide bond ────────────────────────────────────────────────
function peptide(): Entities {
	return {
		before: text(400, 110, 'H₂N–CHR–COOH   +   H₂N–CHR–COOH', { size: 22 }),
		arrow: segment(400, 145, 400, 195, { arrow: 'end', width: 3 }),
		afterL: text(333, 235, 'H₂N–CHR–', { size: 22, anchor: 'end' }),
		afterM: text(375, 235, 'CO–NH', { size: 22, tone: 'error' }),
		afterR: text(417, 235, '–CHR–COOH', { size: 22, anchor: 'start' }),
		water: text(640, 235, '+  $\\ce{H2O}$', { size: 22, tone: 'blue' }),
		bondBox: rect(335, 213, 80, 44, { tone: 'error', fill: 0.12 }),
		bondL: text(375, 285, 'peptide bond', { size: 17, tone: 'error' }),
		...beads(6, 300, 360, 'start')
	};
}

// ── beads: one circle per amino acid ────────────────────────────────────────
const CODES = 'MASKLVTEGDRNPQ';

function beads(n: number, x0: number, y: number, label: 'start' | 'none'): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const x = x0 + i * 42;
		out[`p${i}`] = circle(x, y, 16, {
			tone: i % 3 === 0 ? 'given' : i % 3 === 1 ? 'blue' : 'unknown',
			filled: true
		});
		out[`pt${i}`] = text(x, y, CODES[i % CODES.length]!, { size: 14 });
		if (i) out[`pl${i}`] = segment(x - 26, y, x - 16, y, { width: 2.5, tone: 'error' });
	}
	if (label === 'start') out.pL = text(x0 - 40, y, 'chain:', { size: 16, anchor: 'end' });
	return out;
}

function primary(): Entities {
	return {
		...beads(14, 128, 220, 'none'),
		nEnd: text(80, 220, 'start', { size: 15, anchor: 'end', bold: false }),
		cEnd: text(720, 220, 'end', { size: 15, anchor: 'start', bold: false }),
		top: text(400, 110, 'the order of amino acids: primary structure', { size: 18 }),
		note: text(400, 320, 'one letter per amino acid; a real protein has hundreds', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 5: helix and sheet ─────────────────────────────────────────────────
function secondary(): Entities {
	const out: Entities = {};
	// α-helix: beads round a coil seen from the side.
	const hp: number[] = [];
	for (let i = 0; i < 18; i++) {
		const t = i * 1.75;
		const x = 140 + 75 * Math.sin(t);
		const y = 100 + i * 15;
		hp.push(x, y);
	}
	out.helix = polygon(hp, { tone: 'muted', open: true, width: 2 });
	for (let i = 0; i < 18; i++)
		out[`h${i}`] = circle(hp[2 * i]!, hp[2 * i + 1]!, 9, { tone: 'blue', filled: true });
	for (let i = 0; i + 4 < 18; i += 4)
		out[`hb${i}`] = segment(
			hp[2 * i]!,
			hp[2 * i + 1]! + 9,
			hp[2 * (i + 4)]!,
			hp[2 * (i + 4) + 1]! - 9,
			{
				tone: 'blue',
				dashed: true,
				width: 1.6
			}
		);
	out.helixL = text(140, 395, 'α-helix', { size: 18, tone: 'blue' });
	// β-sheet: three zigzag strands side by side.
	[150, 225, 300].forEach((y, s) => {
		const pts: number[] = [];
		for (let i = 0; i < 9; i++) pts.push(360 + i * 42, y + (i % 2 ? 12 : -12));
		out[`s${s}`] = polygon(pts, { tone: 'given', open: true, width: 3 });
		if (s < 2)
			for (let i = 0; i < 9; i += 2)
				out[`sb${s}${i}`] = segment(360 + i * 42, y - 12 + 16, 360 + i * 42, y + 75 - 12 - 16, {
					tone: 'blue',
					dashed: true,
					width: 1.6
				});
	});
	out.sheetL = text(528, 395, 'β-pleated sheet', { size: 18, tone: 'given' });
	out.hbL = text(528, 80, 'dashed: hydrogen bonds', { size: 15, tone: 'blue' });
	return out;
}

// ── Steps 6 and 8: the folded chain, and unfolding it ───────────────────────
const ROWS = [5, 6, 7, 7, 6, 4];
const FOLD: [number, number][] = (() => {
	const pts: [number, number][] = [];
	ROWS.forEach((n, r) => {
		const y = 140 + r * 34;
		const xs = Array.from({ length: n }, (_, i) => 400 - ((n - 1) * 32) / 2 + i * 32);
		(r % 2 ? xs.reverse() : xs).forEach((x) => pts.push([x, y]));
	});
	return pts;
})();
const N = FOLD.length;
const CX = 400;
const CY = 225;
const inside = FOLD.map(([x, y]) => Math.hypot(x - CX, (y - CY) * 1.1) < 62);
const OPEN: [number, number][] = FOLD.map((_, i) => [
	70 + i * 19.5,
	225 + 70 * Math.sin(i * 0.55) + (i % 3) * 8
]);

function chainAt(t: number): Entities {
	const out: Entities = {};
	const pts: number[] = [];
	for (let i = 0; i < N; i++) {
		const [fx, fy] = FOLD[i]!;
		const [ux, uy] = OPEN[i]!;
		pts.push(fx + (ux - fx) * t, fy + (uy - fy) * t);
	}
	out.backbone = polygon(pts, { tone: 'muted', open: true, width: 2.5 });
	for (let i = 0; i < N; i++)
		out[`b${i}`] = circle(pts[2 * i]!, pts[2 * i + 1]!, 10, {
			tone: inside[i] ? 'given' : 'blue',
			filled: true
		});
	return out;
}

function tertiary(): Entities {
	return {
		...chainAt(0),
		inL: text(640, 200, 'amber: water-fearing R groups,', { size: 15, tone: 'given' }),
		inL2: text(640, 225, 'folded to the inside', { size: 15, tone: 'given' }),
		outL: text(640, 270, 'blue: water-loving R groups,', { size: 15, tone: 'blue' }),
		outL2: text(640, 295, 'on the outside', { size: 15, tone: 'blue' }),
		top: text(400, 70, 'the whole chain folds into one 3D shape', { size: 18 })
	};
}

// ── Step 7: quaternary — RuBisCO ────────────────────────────────────────────
function rubisco(): Entities {
	const out: Entities = {};
	for (let row = 0; row < 2; row++)
		for (let i = 0; i < 4; i++)
			out[`L${row}${i}`] = circle(298 + i * 68, 195 + row * 64, 32, {
				tone: 'result',
				filled: true
			});
	for (let i = 0; i < 4; i++) {
		out[`St${i}`] = circle(298 + i * 68, 133, 18, { tone: 'teal', filled: true });
		out[`Sb${i}`] = circle(298 + i * 68, 321, 18, { tone: 'teal', filled: true });
	}
	out.lL = text(400, 380, 'RuBisCO: 8 large chains (green) + 8 small chains (teal)', { size: 16 });
	out.top = text(400, 70, 'several folded chains fit together: quaternary structure', {
		size: 17
	});
	out.note = text(400, 410, 'simplified: real chains are not spheres', { size: 15, bold: false });
	return out;
}

// ── Step 8: heat it (slider) ────────────────────────────────────────────────
function heatStep(level: number) {
	const t = [0, 0.15, 0.6, 1][Math.max(0, Math.min(3, Math.round(level)))]!;
	const names = ['room temperature', 'warm', 'hot', 'boiling'];
	const state = t < 0.2 ? 'folded: working' : t < 0.8 ? 'unfolding' : 'unfolded: denatured';
	return {
		scene: {
			entities: {
				...chainAt(t),
				tL: text(400, 60, names[Math.max(0, Math.min(3, Math.round(level)))]!, {
					size: 18,
					tone: t > 0.5 ? 'error' : 'ink'
				}),
				sL: text(400, 400, state, { size: 17, tone: t > 0.5 ? 'error' : 'result' })
			}
		},
		metrics: {
			shape: state,
			bonds: t > 0.5 ? 'weak bonds broken; peptide bonds intact' : 'all in place'
		}
	};
}

// ── Step 9: back to the egg, and pulses ─────────────────────────────────────
function eggAndPulses(): Entities {
	const out: Entities = {
		...eggs(true)
	};
	delete out.panA;
	delete out.whiteA;
	delete out.yolkA;
	delete out.aL;
	delete out.arrow;
	delete out.heat;
	out.panB = circle(560, 200, 135, { tone: 'muted' });
	out.whiteB = polygon(blob(560, 200, 95, 0.08), { tone: 'muted', fill: 0.4 });
	out.yolkB = circle(575, 190, 34, { tone: 'given', filled: true });
	out.bL = text(560, 370, 'egg white: ovalbumin, unfolded and tangled', { size: 16 });
	[
		[150, 170],
		[190, 160],
		[230, 172],
		[170, 200],
		[210, 205],
		[250, 198],
		[140, 232],
		[185, 238],
		[228, 236]
	].forEach(([x, y], i) => {
		out[`d${i}`] = circle(x!, y!, 17, { tone: 'given', filled: true });
	});
	out.dL = text(195, 300, 'pulses: about 20–25 % protein', { size: 16 });
	out.dL2 = text(195, 325, 'by dry weight', { size: 15, bold: false });
	return out;
}

const DONE = { shape: 'shape decides the job', bonds: 'peptide bonds in the chain' };

const lesson: LessonInput = {
	id: 'proteins',
	title: 'Proteins: chains that fold into machines',
	summary:
		'Clear, runny egg white turns solid and white in the pan, and stays that way. Join amino acids into a chain, fold it into helices, sheets and a working 3D shape, then heat it and watch the shape fall apart.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['lipids'],
	metrics: [
		{ key: 'shape', label: 'Shape' },
		{ key: 'bonds', label: 'Holding it' }
	],
	goals: [
		{ text: 'Draw the general structure of an amino acid', step: 2 },
		{ text: 'Describe how a peptide bond forms', step: 3 },
		{ text: 'Describe primary and secondary structure', step: 5 },
		{ text: 'Describe tertiary and quaternary structure', step: 7 },
		{ text: 'Explain denaturation and why it stops a protein working', step: 8 },
		{ text: 'Explain what happens to egg white when it is cooked', step: 9 }
	],
	steps: [
		{
			short: 'The egg',
			chapter: 'problem',
			title: 'Clear to white, and no way back',
			body: [
				'Crack an egg into a hot pan. The clear, runny white turns solid and white within a minute. Let it cool and it stays white; it does not turn clear again.',
				'Egg white is mostly water and protein. <b>What has the heat done to the protein?</b>'
			],
			changes: ['+ a raw egg', '+ the same egg cooked'],
			metrics: { shape: '?', bonds: '?' },
			scene: { entities: eggs(false) }
		},
		{
			short: 'Amino acids',
			chapter: 'explore',
			title: 'The building block: an amino acid',
			body: [
				'Proteins are chains of <b>amino acids</b>. Each has a central carbon carrying a hydrogen, an <b>amino group</b> (–NH₂), an acid or <b>carboxyl group</b> (–COOH), and a side group called <b>R</b>.',
				'Proteins in living things are built from <b>20</b> kinds of amino acid, which differ only in their R group. Plants make all 20 from sugars and the nitrogen they take up. People must get nine of them from food.'
			],
			callout: {
				kind: 'concept',
				text: 'Proteins contain carbon, hydrogen, oxygen and nitrogen, and most also contain sulfur. That nitrogen is why plants need nitrate or ammonium from the soil.'
			},
			changes: ['− the eggs', '+ one amino acid with its four groups'],
			metrics: { shape: '?', bonds: '?' },
			scene: { entities: oneAmino() }
		},
		{
			short: 'Peptide bonds',
			chapter: 'derive',
			title: 'Joining amino acids into a chain',
			body: [
				'The carboxyl group of one amino acid reacts with the amino group of the next. A molecule of water is released, a condensation reaction, as with sugars. The new link, –CO–NH–, is a <b>peptide bond</b>.',
				'Repeat this hundreds of times and you have a <b>polypeptide</b>: a chain with an amino end and a carboxyl end. One or more polypeptides make a protein.'
			],
			changes: [
				'− the single amino acid',
				'+ two amino acids joining',
				'+ a chain of beads, one per amino acid'
			],
			metrics: { shape: 'a chain', bonds: 'peptide bonds' },
			scene: { entities: peptide() }
		},
		{
			short: 'Primary',
			chapter: 'explore',
			title: 'The order of amino acids',
			body: [
				'Each protein has its own order of amino acids, set by a gene. This order is the protein’s <b>primary structure</b>.',
				'Most proteins are a few hundred amino acids long. With 20 choices at every position, the number of possible orders is enormous, which is why living things can make so many different proteins.'
			],
			changes: ['~ the chain grows longer', '+ the start and end of the chain'],
			metrics: { shape: 'primary: the order', bonds: 'peptide bonds' },
			scene: { entities: primary() }
		},
		{
			short: 'Helix and sheet',
			chapter: 'explore',
			title: 'Coils and pleats',
			body: [
				'Parts of the chain twist into a coil, the <b>α-helix</b>, or lie back and forth beside each other in a <b>β-pleated sheet</b>. Hydrogen bonds between nearby parts of the backbone hold these shapes.',
				'These local coils and sheets are the <b>secondary structure</b>.'
			],
			changes: ['− the straight chain', '+ an α-helix', '+ a β-pleated sheet'],
			metrics: { shape: 'secondary: helix, sheet', bonds: '+ hydrogen bonds' },
			scene: { entities: secondary() }
		},
		{
			short: 'Folding up',
			chapter: 'explore',
			title: 'The whole chain folds into one shape',
			body: [
				'The whole chain then folds into a compact 3D shape, its <b>tertiary structure</b>. Water-fearing R groups tend to end up inside, away from water; water-loving ones on the outside.',
				'Bonds between R groups hold the fold: hydrogen bonds, ionic bonds between charged R groups, and strong <b>disulfide bridges</b> between sulfur-containing ones. This exact shape is what lets the protein do its job.'
			],
			changes: ['~ the chain folds into a compact shape', '+ inside and outside R groups coloured'],
			metrics: { shape: 'tertiary: 3D fold', bonds: '+ bonds between R groups' },
			scene: { entities: tertiary() }
		},
		{
			short: 'Teams of chains',
			chapter: 'explore',
			title: 'Several chains working together',
			body: [
				'Many proteins are made of more than one folded chain fitted together. This is <b>quaternary structure</b>.',
				'In plants, <b>RuBisCO</b>, the enzyme that fixes carbon dioxide in photosynthesis, is 16 chains: 8 large and 8 small. Leaves contain so much of it that it is often called the most abundant protein on Earth.'
			],
			changes: ['− the single folded chain', '+ RuBisCO: 8 large and 8 small chains'],
			metrics: { shape: 'quaternary: chains together', bonds: 'between chains too' },
			scene: { entities: rubisco() }
		},
		{
			short: 'Turn up the heat',
			chapter: 'derive',
			title: 'Heat shakes the shape apart',
			body: [
				'Drag the slider. As the protein heats up, its atoms vibrate harder. The weak bonds that hold the fold (hydrogen bonds and ionic bonds) break, and the chain unfolds.',
				'This loss of shape is <b>denaturation</b>. The peptide bonds survive, so the order of amino acids is unchanged, but the protein no longer has the shape it needs to work. Strong acids and alkalis can denature proteins too.'
			],
			callout: {
				kind: 'warn',
				text: 'Denatured does not mean broken into amino acids. The chain is whole; only its folding is lost.'
			},
			changes: ['− RuBisCO', '+ the folded chain again', '+ slider: temperature'],
			metrics: heatStep(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'heat', label: 'Heat', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: heatStep(0).scene,
			live: (v) => heatStep(Number(v.heat) || 0)
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Cooked egg white is tangled protein',
			body: [
				'Raw egg white is about nine-tenths water, with folded proteins, mostly <b>ovalbumin</b>, dissolved in it. Heat unfolds them. The open chains stick to each other and tangle into a solid mesh that scatters light, so the white turns opaque.',
				'Cooling does not rebuild the original folds, so the egg stays cooked. For a plant example of a protein-rich food, think of pulses (dal, chana, rajma): their plants get extra nitrogen from bacteria in their root nodules.'
			],
			changes: ['− the slider', '+ the cooked egg', '+ a handful of pulses'],
			metrics: DONE,
			scene: { entities: eggAndPulses() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Proteins are chains of <b>amino acids</b> (20 kinds), each with an amino group, a carboxyl group and an <b>R group</b>.</li><li><b>Peptide bonds</b> form by condensation and make a <b>polypeptide</b>.</li><li><b>Primary</b>: the order; <b>secondary</b>: α-helix and β-sheet; <b>tertiary</b>: the 3D fold; <b>quaternary</b>: several chains together.</li><li>Shape decides function.</li><li><b>Denaturation</b>: heat or strong acid unfolds a protein; the peptide bonds remain.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: enzymes, the proteins that speed up reactions, and why a cut apple turns brown.'
			},
			changes: ['− the egg and pulses', '+ the folded chain'],
			metrics: DONE,
			scene: { entities: tertiary() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'After an enzyme is denatured by heat, which of these is still intact?',
			choices: [
				{ text: 'Its active 3D shape' },
				{ text: 'The order of amino acids, held by peptide bonds', correct: true },
				{ text: 'The hydrogen bonds that held its helices' },
				{ text: 'Nothing: it has been broken into single amino acids' }
			],
			explain:
				'Heat breaks the weak bonds that hold the fold, but not the peptide bonds, so the primary structure survives.'
		},
		{
			kind: 'choice',
			question: 'What do all 20 amino acids used in proteins have in common?',
			choices: [
				{ text: 'The same R group' },
				{ text: 'A ring of six carbon atoms' },
				{ text: 'An amino group and a carboxyl group on the same central carbon', correct: true }
			],
			explain: 'All share the same core; they differ only in the R group.'
		},
		{
			kind: 'number',
			question:
				'How many water molecules are released when 4 amino acids join into one unbranched chain?',
			answer: 3,
			explain:
				'Four amino acids are joined by three peptide bonds, and each bond releases one water molecule.'
		},
		{
			kind: 'choice',
			question:
				'A friend says a boiled egg is hard because heating “adds more protein” to the white. What is wrong?',
			choices: [
				{ text: 'Nothing; heating does make extra protein' },
				{ text: 'The protein is broken down into sugar' },
				{ text: 'The heat removes all the protein' },
				{ text: 'The same proteins unfold and tangle into a solid mesh', correct: true }
			],
			explain:
				'No protein is added: heat denatures the existing proteins, which then stick together.'
		}
	]
};

export default lesson;
