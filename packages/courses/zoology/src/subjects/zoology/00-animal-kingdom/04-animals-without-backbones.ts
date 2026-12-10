import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, grid, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, animals-without-backbones.
 * Built from generic shapes (the kit has none of these): millipede, sponge,
 * flatworm, roundworm, octopus, sea urchin, a vertebral column, a giant squid
 * to scale.
 * Facts: NCERT Class 11 ch. 4 (phyla Porifera, Cnidaria, Platyhelminthes,
 * Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata; Arthropoda
 * largest, Mollusca second largest). Species counts, rounded: about 1.5
 * million animal species described, about 1 million of them insects, and
 * about 5 % vertebrates (Zhang 2013, Animal biodiversity update; IUCN Red
 * List summary tables). Shown as "roughly" in the lesson.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 28): number[] {
	const r = (rot * Math.PI) / 180;
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const px = rx * Math.cos(a);
		const py = ry * Math.sin(a);
		out.push(
			Math.round((cx + px * Math.cos(r) - py * Math.sin(r)) * 10) / 10,
			Math.round((cy + px * Math.sin(r) + py * Math.cos(r)) * 10) / 10
		);
	}
	return out;
}

const R = (v: number) => Math.round(v * 10) / 10;

/** A millipede side on: 10 round segments, two legs under each, antennae. */
function millipede(p: string, x: number, y: number, k = 1): Entities {
	const out: Entities = {};
	for (let i = 0; i < 10; i++) {
		const cx = R(x + (i - 4.5) * 17 * k);
		const cy = R(y + 6 * k * Math.sin(i * 0.7));
		out[`${p}s${i}`] = circle(cx, cy, 10 * k, { tone: 'accent', filled: true });
		out[`${p}a${i}`] = segment(R(cx - 4 * k), R(cy + 9 * k), R(cx - 7 * k), R(cy + 20 * k), {
			tone: 'accent',
			width: 1.5
		});
		out[`${p}b${i}`] = segment(R(cx + 4 * k), R(cy + 9 * k), R(cx + 1 * k), R(cy + 20 * k), {
			tone: 'accent',
			width: 1.5
		});
	}
	out[`${p}ant`] = segment(R(x + 84 * k), R(y - 6 * k), R(x + 100 * k), R(y - 22 * k), {
		tone: 'accent',
		width: 1.5
	});
	return out;
}

/** A vase sponge, as in what-makes-an-animal. */
function sponge(p: string, x: number, y: number, k = 1): Entities {
	const out: Entities = {
		[`${p}body`]: polygon(
			[-35, 75, -44, 10, -50, -70, 50, -70, 44, 10, 35, 75].map((v, i) =>
				R(i % 2 ? y + v * k : x + v * k)
			),
			{ tone: 'given', fill: 0.35, width: 2.5 }
		),
		[`${p}top`]: polygon(ell(x, y - 70 * k, 50 * k, 10 * k), { tone: 'given', fill: 0.7, width: 2 })
	};
	[
		[-22, -40],
		[8, -45],
		[28, -20],
		[-10, -12],
		[-28, 12],
		[14, 14],
		[-6, 42],
		[20, 48]
	].forEach(([dx, dy], i) => {
		out[`${p}h${i}`] = circle(R(x + dx! * k), R(y + dy! * k), 5 * k, {
			tone: 'given',
			filled: true
		});
	});
	return out;
}

function octopus(p: string, x: number, y: number): Entities {
	const out: Entities = {
		[`${p}head`]: polygon(ell(x, y - 35, 32, 38), { tone: 'error', fill: 0.35, width: 2.2 }),
		[`${p}e1`]: circle(x - 12, y - 22, 4, { tone: 'ink', filled: true }),
		[`${p}e2`]: circle(x + 12, y - 22, 4, { tone: 'ink', filled: true })
	};
	for (let a = 0; a < 8; a++) {
		const x0 = x - 28 + a * 8;
		const dir = a < 4 ? -1 : 1;
		const pts: number[] = [];
		for (let k = 0; k <= 8; k++)
			pts.push(
				R(x0 + dir * k * (0.5 + (a < 4 ? 3 - a : a - 4) * 1.3)),
				R(y + k * 8 + 6 * Math.sin(k * 0.9 + a))
			);
		out[`${p}arm${a}`] = polygon(pts, { open: true, tone: 'error', width: 3.5 });
	}
	return out;
}

function urchin(p: string, x: number, y: number): Entities {
	const out: Entities = { [`${p}b`]: circle(x, y, 30, { tone: 'unknown', filled: true }) };
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2;
		out[`${p}s${i}`] = segment(
			R(x + 30 * Math.cos(a)),
			R(y + 30 * Math.sin(a)),
			R(x + 52 * Math.cos(a)),
			R(y + 52 * Math.sin(a)),
			{ tone: 'unknown', width: 2 }
		);
	}
	return out;
}

// ── Step 1: the garden bed ──────────────────────────────────────────────────
function garden(): Entities {
	return {
		soil: rect(30, 300, 740, 110, { tone: 'accent', fill: 0.12, width: 0 }),
		ground: segment(30, 300, 770, 300, { tone: 'accent', width: 2 }),
		ew: animal(170, 355, 'earthworm', { s: 0.6, phase: 0.2 }),
		sn: animal(130, 268, 'snail', { s: 0.6 }),
		an: animal(300, 270, 'insect', { s: 0.45, wings: false }),
		sp: animal(450, 255, 'spider', { s: 0.5 }),
		...millipede('mp', 620, 272, 0.9),
		n0: text(130, 200, 'snail', { size: 16 }),
		n1: text(300, 210, 'ant', { size: 16 }),
		n2: text(450, 190, 'spider', { size: 16 }),
		n3: text(620, 220, 'millipede', { size: 16 }),
		n4: text(330, 370, 'earthworm', { size: 16, anchor: 'start' }),
		q: text(400, 80, 'Which of these has a backbone?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: what a backbone is ──────────────────────────────────────────────
function backbone(): Entities {
	const out: Entities = {
		fi: animal(400, 210, 'fish', { s: 2.4, hide: ['scales', 'fins', 'eye'], tone: 'muted' }),
		cord: segment(260, 196, 590, 196, { tone: 'given', width: 4 }),
		skull: polygon(ell(600, 200, 38, 30), { tone: 'muted', fill: 0.3, width: 2 }),
		l1: text(400, 360, 'vertebrae: small bones in a chain', { size: 16 }),
		l1a: segment(400, 345, 400, 220, { tone: 'muted', width: 1.5 }),
		l2: text(250, 90, 'spinal cord, running through', { size: 16, tone: 'given' }),
		l2a: segment(270, 102, 300, 192, { tone: 'given', width: 1.5 }),
		l3: text(640, 90, 'skull round the brain', { size: 16 }),
		l3a: segment(630, 102, 610, 170, { tone: 'muted', width: 1.5 })
	};
	for (let i = 0; i < 14; i++)
		out[`v${i}`] = rect(250 + i * 24, 196, 20, 18, { tone: 'muted', fill: 0.6, width: 1.5 });
	return out;
}

// ── Step 3: sponges and cnidarians ──────────────────────────────────────────
function spongesAndStingers(): Entities {
	return {
		...sponge('sp', 190, 210),
		in1: segment(100, 190, 142, 190, { arrow: 'end', tone: 'blue', width: 2 }),
		in2: segment(100, 240, 142, 240, { arrow: 'end', tone: 'blue', width: 2 }),
		out: segment(190, 125, 190, 75, { arrow: 'end', tone: 'blue', width: 2.5 }),
		spL: text(190, 320, 'sponges (Porifera)', { size: 17 }),
		spL2: text(190, 346, 'water in through pores, out the top', { size: 15, bold: false }),
		jf: animal(560, 195, 'jellyfish', { s: 1.1 }),
		jfL: text(560, 320, 'jellyfish and corals (Cnidaria)', { size: 17 }),
		jfL2: text(560, 346, 'tentacles armed with stinging cells', { size: 15, bold: false })
	};
}

// ── Step 4: three kinds of worm ─────────────────────────────────────────────
function worms(): Entities {
	return {
		fw: polygon([60, 100, 80, 86, 220, 92, 250, 100, 220, 108, 80, 114], {
			tone: 'given',
			fill: 0.35,
			width: 2
		}),
		fwE1: circle(78, 96, 2.5, { tone: 'ink', filled: true }),
		fwE2: circle(78, 104, 2.5, { tone: 'ink', filled: true }),
		fwL: text(470, 90, 'Flatworms (Platyhelminthes): flat as a ribbon', { size: 16 }),
		fwL2: text(470, 114, 'planarian, liver fluke, tapeworm', { size: 15, bold: false }),
		rw: polygon(ell(155, 215, 100, 8), { tone: 'muted', fill: 0.4, width: 2 }),
		rwL: text(470, 205, 'Roundworms (Aschelminthes): round, no rings', { size: 16 }),
		rwL2: text(470, 229, 'Ascaris, hookworm', { size: 15, bold: false }),
		ew: animal(155, 330, 'earthworm', { s: 0.85 }),
		ewL: text(470, 320, 'Segmented worms (Annelida): a body of rings', { size: 16 }),
		ewL2: text(470, 344, 'earthworm, leech', { size: 15, bold: false })
	};
}

// ── Step 5: molluscs and echinoderms ────────────────────────────────────────
function molluscs(): Entities {
	return {
		sn: animal(110, 200, 'snail', { s: 0.8 }),
		...octopus('oc', 270, 200),
		moL: text(190, 320, 'molluscs (Mollusca)', { size: 17 }),
		moL2: text(190, 346, 'soft body, usually a shell', { size: 15, bold: false }),
		st: animal(520, 200, 'starfish', { s: 0.8 }),
		...urchin('ur', 680, 200),
		ecL: text(600, 320, 'echinoderms (Echinodermata)', { size: 17 }),
		ecL2: text(600, 346, 'spiny skin, tube feet, all in the sea', { size: 15, bold: false })
	};
}

// ── Step 6: arthropods ──────────────────────────────────────────────────────
function arthropods(): Entities {
	return {
		in: animal(120, 190, 'insect', { s: 0.7 }),
		sp: animal(320, 190, 'spider', { s: 0.7 }),
		cr: animal(510, 190, 'crab', { s: 0.75 }),
		...millipede('mp', 680, 195, 0.8),
		l0: text(120, 260, 'insect', { size: 16 }),
		l1: text(320, 260, 'spider', { size: 16 }),
		l2: text(510, 260, 'crab', { size: 16 }),
		l3: text(680, 260, 'millipede', { size: 16 }),
		key: text(400, 330, 'Arthropods (Arthropoda): jointed legs, hard outer skeleton', { size: 18 }),
		key2: text(400, 365, 'the largest group of animals by far', { size: 16, bold: false })
	};
}

// ── Step 7: how many ────────────────────────────────────────────────────────
function counts(): Entities {
	const insects = Array.from({ length: 65 }, (_, i) => i);
	return {
		g: grid(70, 70, 10, 10, {
			cell: 30,
			shaded: insects,
			tone: 'given',
			regions: [{ r0: 9, c0: 5, r1: 10, c1: 10, tone: 'error' }]
		}),
		t: text(220, 395, 'Every 100 known animal species, roughly', { size: 16 }),
		k1: rect(430, 110, 26, 26, { tone: 'given', fill: 0.6, width: 1.5 }),
		k1t: text(470, 123, 'about 65 are insects', { size: 17, anchor: 'start' }),
		k2: rect(430, 180, 26, 26, { width: 1.5, tone: 'muted', fill: 0 }),
		k2t: text(470, 193, 'about 30 are other invertebrates', { size: 16, anchor: 'start' }),
		k3: rect(430, 250, 26, 26, { tone: 'error', fill: 0.6, width: 1.5 }),
		k3t: text(470, 263, 'about 5 have a backbone', { size: 17, anchor: 'start' }),
		k4: text(430, 330, 'All fish, frogs, reptiles, birds', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		k5: text(430, 354, 'and mammals together: about 5', { size: 15, anchor: 'start', bold: false })
	};
}

// ── Step 8: not all small ───────────────────────────────────────────────────
function giantSquid(): Entities {
	// 1 m = 60 scene units.
	const pts: number[] = [];
	for (let k = 0; k <= 10; k++) pts.push(R(320 + k * 42), R(250 + 8 * Math.sin(k * 0.8)));
	return {
		mantle: polygon([60, 250, 110, 225, 250, 230, 320, 250, 250, 270, 110, 275], {
			tone: 'error',
			fill: 0.35,
			width: 2
		}),
		fin: polygon([60, 250, 40, 230, 80, 240, 40, 270, 80, 260], {
			tone: 'error',
			fill: 0.35,
			width: 2
		}),
		eye: circle(290, 248, 6, { tone: 'ink', filled: true }),
		arms: polygon([320, 245, 420, 238, 420, 262, 320, 255], { tone: 'error', fill: 0.3, width: 2 }),
		tent: polygon(pts, { open: true, tone: 'error', width: 3 }),
		hu: animal(700, 170, 'human', { s: 0.68, tone: 'given' }),
		hl: text(700, 100, 'a person, 1.7 m', { size: 15 }),
		bar: segment(40, 330, 740, 330, { arrow: 'both', tone: 'muted', width: 2 }),
		barL: text(390, 355, 'about 12 m, including its two long tentacles', { size: 16 }),
		title: text(400, 60, 'Giant squid: an invertebrate', { size: 18 })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const G: [string, string, number, number][] = [
		['sponges', 'pores', 110, 90],
		['cnidarians', 'stinging cells', 300, 90],
		['flatworms', 'flat', 490, 90],
		['roundworms', 'round, no rings', 680, 90],
		['segmented worms', 'rings', 110, 230],
		['molluscs', 'soft body, shell', 300, 230],
		['echinoderms', 'spiny skin', 490, 230],
		['arthropods', 'jointed legs', 680, 230]
	];
	const out: Entities = {};
	G.forEach(([n, f, x, y], i) => {
		out[`n${i}`] = text(x, y, n, { size: 17 });
		out[`f${i}`] = text(x, y + 28, f, { size: 15, bold: false, tone: 'muted' });
	});
	out.line = text(400, 370, 'No backbone: about 95 in every 100 animal species', {
		size: 18,
		tone: 'accent'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'animals-without-backbones',
	title: 'Invertebrates: most animals have no backbone',
	summary:
		'An earthworm, a snail, an ant, a spider and a millipede: not one has a backbone. Nor do roughly 95 out of every 100 kinds of animal. Meet the main groups.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['body-plans-and-symmetry'],
	metrics: [
		{ key: 'backbone', label: 'Backbone?' },
		{ key: 'groups', label: 'Groups met' },
		{ key: 'share', label: 'Share of species' }
	],
	goals: [
		{ text: 'Say what a backbone is and what “invertebrate” means', step: 2 },
		{ text: 'Name the main invertebrate groups by one visible feature each', step: 6 },
		{ text: 'Estimate the share of animal species that are invertebrates and insects', step: 7 }
	],
	steps: [
		{
			short: 'The garden bed',
			chapter: 'problem',
			title: 'Count the animals in a garden bed',
			body: [
				'Turn over a stone in a garden or a field. You may find an earthworm, a snail, a few ants, a spider and a millipede.',
				'Five very different animals. <b>Which of them has a backbone?</b> None of them. And the garden is typical of the whole animal kingdom.'
			],
			changes: ['+ soil, a snail, an ant, a spider, a millipede and an earthworm'],
			metrics: { backbone: '?', groups: 0, share: '?' },
			scene: { entities: garden() }
		},
		{
			short: 'A backbone',
			chapter: 'explore',
			title: 'What a backbone is',
			body: [
				'Inside a fish, a frog or you runs a chain of small bones, the <b>vertebrae</b>. Together they make the backbone, which protects the spinal cord running through it. A skull protects the brain.',
				'Animals with a backbone are <b>vertebrates</b>. Every other animal is an <b>invertebrate</b> (<i>in-</i> = without).'
			],
			callout: {
				kind: 'warn',
				text: '“Invertebrate” is not one family of relatives. It only means “not a vertebrate”, and it lumps together groups as different as sponges and octopuses.'
			},
			changes: ['− the garden bed', '+ a fish with its backbone, spinal cord and skull'],
			metrics: { backbone: 'fish: yes', groups: 0, share: '?' },
			scene: { entities: backbone() }
		},
		{
			short: 'Sponges, stingers',
			chapter: 'explore',
			title: 'The simplest: sponges, jellyfish and corals',
			body: [
				'<b>Sponges</b> are bodies full of holes. They pump water in through tiny pores and out of the top, and filter food from it. Their group is Porifera, “pore-bearers”.',
				'<b>Jellyfish, corals, sea anemones</b> and the tiny freshwater <i>Hydra</i> have tentacles armed with stinging cells, which fire tiny harpoons into prey. Their group is Cnidaria (<i>knidē</i> = nettle).'
			],
			changes: ['− the fish', '+ a sponge, with water flowing through', '+ a jellyfish'],
			metrics: { backbone: 'no', groups: 2, share: '?' },
			scene: { entities: spongesAndStingers() }
		},
		{
			short: 'Three kinds of worm',
			chapter: 'explore',
			title: '“Worm” is three different groups',
			body: [
				'<b>Flatworms</b> are flat as a ribbon. Some live freely, like planarians; many live inside other animals, like tapeworms and liver flukes. <b>Roundworms</b> are round in cross-section, smooth and unringed; <i>Ascaris</i> and hookworms live in human intestines.',
				'<b>Segmented worms</b>, like the earthworm and the leech, are built from a row of rings, or segments (Latin <i>anellus</i> = little ring, hence Annelida).'
			],
			callout: {
				kind: 'tip',
				text: 'Health link: roundworm eggs spread through soil, unwashed hands and food, and hookworm larvae get in through bare feet. Hand washing, footwear and clean toilets prevent most infections.'
			},
			changes: ['− sponge and jellyfish', '+ a flatworm, a roundworm and an earthworm'],
			metrics: { backbone: 'no', groups: 5, share: '?' },
			scene: { entities: worms() }
		},
		{
			short: 'Soft or spiny',
			chapter: 'explore',
			title: 'Soft bodies and spiny skins',
			body: [
				'<b>Molluscs</b> have a soft body, and most make a shell: snails, slugs, oysters, mussels. The octopus has lost its shell. Molluscs are the second-largest group of animals.',
				'<b>Echinoderms</b> (<i>echinos</i> = hedgehog, <i>derma</i> = skin) have spiny skin and walk on tiny water-filled tube feet: starfish, sea urchins, sea cucumbers. Every one of them lives in the sea.'
			],
			changes: ['− the worms', '+ a snail and an octopus', '+ a starfish and a sea urchin'],
			metrics: { backbone: 'no', groups: 7, share: '?' },
			scene: { entities: molluscs() }
		},
		{
			short: 'Jointed legs',
			chapter: 'explore',
			title: 'The biggest group: jointed legs',
			body: [
				'Ants, butterflies, spiders, scorpions, crabs, prawns and millipedes all have <b>legs with joints</b> and a <b>hard outer skeleton</b>. They are the <b>arthropods</b> (<i>arthron</i> = joint, <i>pous</i> = foot).',
				'They are the largest group of animals by far, and insects are the largest part of it. The next lesson looks at them closely.'
			],
			changes: ['− molluscs and echinoderms', '+ an insect, a spider, a crab and a millipede'],
			metrics: { backbone: 'no', groups: 8, share: '?' },
			scene: { entities: arthropods() }
		},
		{
			short: 'How many?',
			chapter: 'prove',
			title: 'How many animals have no backbone?',
			body: [
				'Biologists have named roughly 1.5 million animal species. About 1 million of them are insects. All the vertebrates together, every fish, frog, reptile, bird and mammal, come to only about 5 in every 100.',
				'So <b>about 95 % of known animal species are invertebrates</b>, and roughly two in every three are insects. New ones are named every year, mostly invertebrates.'
			],
			callout: {
				kind: 'insight',
				text: 'These are species that have been described. Many more, especially small insects in tropical forests, have not been named yet.'
			},
			changes: ['− the arthropods', '+ a 10 × 10 grid: insects, other invertebrates, vertebrates'],
			metrics: { backbone: 'no', groups: 8, share: '≈ 95 %' },
			scene: { entities: counts() }
		},
		{
			short: 'Not all small',
			chapter: 'insight',
			title: 'No backbone does not mean small',
			body: [
				'It is easy to picture invertebrates as tiny. The giant squid, a mollusc, can reach about 12 m from the tip of its body to the end of its two long tentacles.',
				'It has no backbone. Its soft body is held up by the water around it.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every creepy-crawly is an insect. A spider, a millipede and an earthworm are all invertebrates, but none of them is an insect.'
			},
			changes: ['− the grid', '+ a giant squid next to a person, to scale'],
			metrics: { backbone: 'no', groups: 8, share: '≈ 95 %' },
			scene: { entities: giantSquid() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>vertebrate</b> has a backbone of vertebrae; every other animal is an <b>invertebrate</b>.</li><li>Main invertebrate groups: <b>sponges</b> (Porifera, pores), <b>cnidarians</b> (stinging cells), <b>flatworms</b> (Platyhelminthes), <b>roundworms</b> (Aschelminthes), <b>segmented worms</b> (Annelida), <b>molluscs</b> (soft body, shell), <b>echinoderms</b> (spiny skin), <b>arthropods</b> (jointed legs).</li><li>About 95 % of known animal species are invertebrates; roughly two in three are insects.</li></ul>',
				'The next time you weed a garden, you are working among most of the animal kingdom.'
			],
			callout: {
				kind: 'next',
				text: 'Next: is a spider an insect? A closer look at the arthropods.'
			},
			changes: ['− the squid', '+ the eight groups with one feature each'],
			metrics: { backbone: 'no', groups: 8, share: '≈ 95 %' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An octopus has a large brain and no shell. Which group does it belong to?',
			choices: [
				{ text: 'Vertebrates, because it is clever' },
				{ text: 'Molluscs, like the snail', correct: true },
				{ text: 'Echinoderms, because it lives in the sea' },
				{ text: 'Cnidarians, because it has tentacles' }
			],
			explain:
				'The octopus is a mollusc that has lost its shell; it has no backbone, however clever it is.'
		},
		{
			kind: 'choice',
			question: 'An earthworm and a tapeworm are both called worms. Are they in the same group?',
			choices: [
				{ text: 'Yes: all worms are one group' },
				{ text: 'Yes: both live in soil' },
				{ text: 'No: the earthworm is a segmented worm, the tapeworm a flatworm', correct: true }
			],
			explain:
				'“Worm” describes a long soft shape; flatworms, roundworms and segmented worms are separate groups.'
		},
		{
			kind: 'number',
			question: 'Out of every 100 known animal species, about how many have a backbone?',
			answer: 5,
			tolerance: 2,
			explain:
				'Fish, amphibians, reptiles, birds and mammals together are only about 5 % of named animal species.'
		},
		{
			kind: 'choice',
			question: 'Which feature do all arthropods share?',
			choices: [
				{ text: 'Six legs' },
				{ text: 'Wings' },
				{ text: 'A shell made of calcium, like a snail' },
				{ text: 'Jointed legs and a hard outer skeleton', correct: true }
			],
			explain:
				'Insects, spiders, crabs and millipedes all have jointed legs and an outer skeleton; only insects have six legs.'
		}
	]
};

export default lesson;
