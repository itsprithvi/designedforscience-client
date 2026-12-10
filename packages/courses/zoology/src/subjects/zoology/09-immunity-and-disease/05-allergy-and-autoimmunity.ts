import type { Entity, Tone } from '@dfs/engine';
import { animal, bodyOutline, skeletonJoint } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `allergy-and-autoimmunity`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease": allergy as an
 * exaggerated response to allergens (dust mites, pollen, animal dander);
 * IgE antibodies; mast cells release histamine and serotonin; sneezing,
 * watery eyes, running nose, difficulty in breathing; antihistamines,
 * adrenaline and steroids; autoimmunity (rheumatoid arthritis); tissue and
 * blood group matching before a transplant, lifelong immunosuppressants,
 * cell-mediated response responsible for graft rejection; primary lymphoid
 * organs (bone marrow, thymus) and secondary (spleen, lymph nodes, tonsils,
 * Peyer's patches of the small intestine, appendix); MALT about 50 % of the
 * body's lymphoid tissue; the thymus is large at birth and shrinks with age.
 * Campbell ch. 43: IgE binds mast cells after the first exposure
 * (sensitisation); the allergen cross-links IgE on the second; type 1
 * diabetes destroys the beta cells of the islets; rheumatoid arthritis
 * inflames the synovial membrane. Anaphylaxis advice: general public-health
 * guidance (adrenaline and emergency help).
 * Built from generic shapes: pollen grain, mast cell with IgE and granules,
 * islet with beta cells, donor cells with surface markers, organ markers on
 * the body outline.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

/** A spiky pollen grain. */
function pollen(p: string, cx: number, cy: number, r: number): Entities {
	const pts: number[] = [];
	const n = 16;
	for (let i = 0; i < n * 2; i++) {
		const a = (i / (n * 2)) * Math.PI * 2;
		const rr = i % 2 === 0 ? r * 1.25 : r;
		pts.push(r1(cx + rr * Math.cos(a)), r1(cy + rr * Math.sin(a)));
	}
	return {
		[`${p}g`]: polygon(pts, { tone: 'given', fill: 0.45, width: 2 }),
		[`${p}c`]: circle(cx, cy, r * 0.45, { tone: 'given', filled: true })
	};
}

/** A small Y (antibody icon): base at (x, y), pointing at `deg` (0 = up). */
function yIcon(p: string, x: number, y: number, deg: number, k = 1, tone: Tone = 'blue'): Entities {
	const a = (deg * Math.PI) / 180;
	const rot = (dx: number, dy: number): [number, number] => [
		r1(x + dx * Math.cos(a) - dy * Math.sin(a)),
		r1(y + dx * Math.sin(a) + dy * Math.cos(a))
	];
	const fork = rot(0, -14 * k);
	const l = rot(-9 * k, -24 * k);
	const r = rot(9 * k, -24 * k);
	return {
		[`${p}s`]: segment(r1(x), r1(y), fork[0], fork[1], { width: 3, tone }),
		[`${p}l`]: segment(fork[0], fork[1], l[0], l[1], { width: 3, tone }),
		[`${p}r`]: segment(fork[0], fork[1], r[0], r[1], { width: 3, tone })
	};
}

// ── Step 1: the puzzle ─────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...pollen('p', 200, 180, 55),
		pL: T(200, 280, 'a pollen grain, often about 0.03 mm', 16, { tone: 'given' }),
		pN: T(200, 305, 'harmless: no toxin, cannot infect', 15, { bold: false }),
		h: animal(590, 180, 'human', { s: 0.9 }),
		hL: T(590, 290, 'sneezing for weeks', 16, { tone: 'error' }),
		a: arrow(290, 180, 500, 180, 'muted'),
		q: T(400, 390, 'Why does something harmless make some people ill?', 20, { tone: 'unknown' })
	};
}

// ── Step 2: allergens ──────────────────────────────────────────────────────
function allergens(): Entities {
	return {
		...pollen('p', 140, 170, 40),
		pL: T(140, 260, 'pollen', 16, { tone: 'given' }),
		mite: animal(400, 170, 'spider', { s: 0.6, tone: 'muted' }),
		mL: T(400, 260, 'house dust mites', 16, { tone: 'muted' }),
		mN: T(400, 285, '(tiny relatives of spiders)', 14, { bold: false }),
		cat: animal(660, 170, 'cat', { s: 0.6 }),
		cL: T(660, 260, 'pet skin flakes', 16),
		note: T(400, 360, 'All harmless. In an allergy, the immune system', 17),
		note2: T(400, 388, 'treats them as dangerous: they become allergens', 17, { tone: 'error' })
	};
}

// ── Steps 3–4: the mast cell ───────────────────────────────────────────────
const MC = { x: 470, y: 230, r: 95 };
const GRANULES: [number, number][] = [
	[-40, -30],
	[0, -45],
	[40, -25],
	[-50, 15],
	[-10, 5],
	[35, 20],
	[-25, 45],
	[15, 50]
];
function mastCell(stage: 0 | 1 | 2): Entities {
	const out: Entities = {
		mc: circle(MC.x, MC.y, MC.r, { tone: 'accent', filled: true }),
		mcN: circle(MC.x - 55, MC.y + 25, 22, { tone: 'unknown', filled: true }),
		mcL: T(MC.x, MC.y + MC.r + 30, 'mast cell (in skin, nose, airways)', 16, { tone: 'accent' })
	};
	GRANULES.forEach(([dx, dy], i) => {
		const out2 = stage === 2;
		const gx = out2 ? MC.x + dx * 2.6 + (dx >= 0 ? 60 : -60) : MC.x + dx;
		const gy = out2 ? MC.y + dy * 1.8 : MC.y + dy;
		out[`gr${i}`] = circle(r1(gx), r1(gy), 9, { tone: out2 ? 'error' : 'accent', filled: true });
	});
	if (stage >= 1) {
		[-60, -30, 0, 30, 60].forEach((d, i) => {
			const a = (d * Math.PI) / 180;
			Object.assign(
				out,
				yIcon(`ige${i}`, r1(MC.x + MC.r * Math.sin(a)), r1(MC.y - MC.r * Math.cos(a)), d, 1.3)
			);
		});
	}
	return out;
}
function sensitise(): Entities {
	return {
		b: circle(130, 140, 36, { tone: 'given', filled: true }),
		bN: circle(130, 140, 26, { tone: 'unknown', filled: true }),
		bL: T(130, 200, 'B cell', 16, { tone: 'given' }),
		a: arrow(175, 150, 330, 175, 'blue', 2.5),
		aL: T(240, 130, 'makes IgE', 16, { tone: 'blue' }),
		...mastCell(1),
		igL: T(700, 110, 'IgE waits', 16, { tone: 'blue' }),
		igL2: T(700, 133, 'on the surface', 15, { tone: 'blue', bold: false }),
		note: T(130, 300, 'first meeting:', 16),
		note2: T(130, 325, 'no symptoms yet', 15, { bold: false })
	};
}
function trigger(released: boolean): Entities {
	const out: Entities = {
		...mastCell(released ? 2 : 1),
		...pollen('p', MC.x, MC.y - MC.r - 48, 20),
		pL: T(MC.x - 110, 60, 'pollen again', 16, { tone: 'given' }),
		note: T(130, 300, 'second meeting:', 16),
		note2: T(130, 325, 'within minutes', 15, { bold: false })
	};
	if (released) {
		out.hL = T(700, 380, 'histamine', 17, { tone: 'error' });
		out.hL2 = T(700, 405, '(and serotonin)', 15, { tone: 'error', bold: false });
	}
	return out;
}

// ── Step 5: effects and treatment ──────────────────────────────────────────
function effects(): Entities {
	return {
		t: table(
			40,
			40,
			[
				['Histamine makes…', 'so you get…'],
				['blood vessels leak', 'swelling, watery eyes, hives'],
				['nose make more mucus', 'a running, blocked nose'],
				['nerve endings fire', 'itching and sneezing'],
				['airway muscles tighten', 'wheezing, hard to breathe']
			],
			{ colW: [300, 300], rowH: 48, size: 16 }
		),
		tr: T(370, 305, 'Medicines a doctor may use: antihistamines, steroids, adrenaline', 16, {
			tone: 'result'
		}),
		ana: T(370, 355, 'Anaphylaxis: the whole body at once, in minutes.', 17, { tone: 'error' }),
		ana2: T(370, 385, 'An emergency: adrenaline and urgent medical help', 16, {
			tone: 'error',
			bold: false
		})
	};
}

// ── Step 6: autoimmunity ───────────────────────────────────────────────────
function autoimmune(): Entities {
	const out: Entities = {
		j: skeletonJoint(190, 200, 'hinge', {
			view: 'joint',
			s: 0.7,
			highlight: 'capsule',
			highlightTone: 'error',
			labels: ['capsule']
		}),
		jL: T(190, 395, 'rheumatoid arthritis: joint linings', 16, { tone: 'error' }),
		isl: circle(600, 190, 95, { tone: 'given', dashed: true }),
		islL: T(600, 70, 'an islet in the pancreas', 15, { tone: 'given' }),
		bL: T(600, 395, 'type 1 diabetes: insulin-making β cells', 16, { tone: 'error' })
	};
	for (let i = 0; i < 7; i++) {
		const a = (i / 7) * Math.PI * 2;
		const dead = i < 3;
		out[`bc${i}`] = circle(r1(600 + 50 * Math.cos(a)), r1(190 + 50 * Math.sin(a)), 20, {
			tone: dead ? 'muted' : 'result',
			filled: !dead,
			dashed: dead
		});
	}
	out.tc = circle(600, 190, 22, { tone: 'teal', filled: true });
	out.tcN = circle(600, 190, 15, { tone: 'unknown', filled: true });
	out.tcL = T(600, 310, 'T cells attack the β cells (green)', 15, { tone: 'teal' });
	return out;
}

// ── Step 7: transplants ────────────────────────────────────────────────────
function marker(kind: number, x: number, y: number, tone: Tone): Entity {
	const shapes: number[][] = [
		[x - 9, y, x + 9, y, x, y - 14],
		[x - 8, y, x + 8, y, x + 8, y - 14, x - 8, y - 14],
		[x - 10, y, x - 4, y - 13, x + 4, y - 13, x + 10, y]
	];
	return polygon(shapes[kind]!, { tone, fill: 0.6, width: 1.5 });
}
function cellWithMarkers(
	p: string,
	cx: number,
	cy: number,
	kinds: number[],
	tone: Tone,
	label: string
): Entities {
	const out: Entities = {
		[`${p}c`]: circle(cx, cy, 55, { tone: 'teal', filled: true }),
		[`${p}n`]: circle(cx, cy + 10, 18, { tone: 'unknown', filled: true }),
		[`${p}L`]: T(cx, cy + 85, label, 15, { tone })
	};
	kinds.forEach((k, i) => {
		const a = ((i - 1) * 40 * Math.PI) / 180;
		out[`${p}m${i}`] = marker(k, r1(cx + 55 * Math.sin(a)), r1(cy - 55 * Math.cos(a)), tone);
	});
	return out;
}
function transplant(): Entities {
	return {
		...cellWithMarkers('you', 130, 170, [0, 0, 1], 'result', 'your cells'),
		...cellWithMarkers('ok', 400, 170, [0, 0, 1], 'result', 'a well-matched donor'),
		...cellWithMarkers('bad', 670, 170, [2, 1, 2], 'error', 'a poorly matched donor'),
		tk: circle(670, 340, 24, { tone: 'teal', filled: true }),
		tkN: circle(670, 340, 16, { tone: 'unknown', filled: true }),
		tkA: arrow(670, 312, 670, 262, 'error', 2.5),
		tkL: T(560, 345, 'T cell attacks', 15, { tone: 'error', anchor: 'end' }),
		note: T(330, 320, 'same markers: little attack', 16, { tone: 'result' }),
		note2: T(400, 405, 'Match blood group and tissue type, then medicines to calm T cells', 16, {
			bold: false
		})
	};
}

// ── Step 8: lymphoid organs ────────────────────────────────────────────────
function lymphoid(): Entities {
	const out: Entities = {
		b: bodyOutline(400, 225, { show: ['body'] })
	};
	const spots: [string, number, number, Tone][] = [
		['tons', 400, 72, 'result'],
		['thy', 400, 110, 'unknown'],
		['ln1', 352, 125, 'result'],
		['ln2', 448, 125, 'result'],
		['spl', 440, 172, 'result'],
		['pey', 400, 220, 'result'],
		['ln3', 378, 252, 'result'],
		['ln4', 422, 252, 'result'],
		['bm1', 372, 325, 'unknown'],
		['bm2', 428, 325, 'unknown']
	];
	spots.forEach(([id, x, y, tone]) => {
		out[id] = circle(x, y, id === 'spl' ? 11 : 8, { tone, filled: true });
	});
	const label = (
		id: string,
		tx: number,
		ty: number,
		px: number,
		py: number,
		s: string,
		tone: Tone
	) => {
		const left = tx < 400;
		out[`${id}L`] = T(tx, ty, s, 16, { tone, anchor: left ? 'end' : 'start' });
		out[`${id}P`] = segment(tx + (left ? 6 : -6), ty, px, py, { width: 1.5, tone });
	};
	label('tons', 280, 60, 392, 70, 'tonsils', 'result');
	label('thy', 280, 110, 392, 110, 'thymus', 'unknown');
	label('bm', 280, 325, 364, 325, 'bone marrow', 'unknown');
	label('ln', 540, 110, 456, 123, 'lymph nodes', 'result');
	label('spl', 540, 172, 451, 172, 'spleen', 'result');
	label('pey', 540, 225, 408, 221, 'Peyer’s patches (gut)', 'result');
	label('ln5', 540, 270, 430, 254, 'lymph nodes', 'result');
	out.k1 = T(150, 390, 'violet: primary (made, mature)', 15, { tone: 'unknown' });
	out.k2 = T(640, 390, 'green: secondary (meet germs)', 15, { tone: 'result' });
	return out;
}

// ── Recap ──────────────────────────────────────────────────────────────────
function misfires(): Entities {
	return {
		t: table(
			35,
			60,
			[
				['When immunity…', 'Target', 'Example'],
				['overreacts (allergy)', 'a harmless allergen', 'hay fever, asthma attacks'],
				['attacks self (autoimmunity)', 'your own tissue', 'rheumatoid arthritis, type 1 diabetes'],
				['does its job too well', 'a transplanted organ', 'rejection, unless matched']
			],
			{ colW: [250, 180, 300], rowH: 58, size: 15 }
		),
		note: T(400, 335, 'Same weapons in every case: antibodies, T cells, mast cells', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'allergy-and-autoimmunity',
	title: 'When immunity misfires: allergy and autoimmunity',
	summary:
		'Pollen is harmless, so why do some people sneeze for weeks every spring? See how IgE and mast cells cause allergy, how the body can attack itself, why transplants need matching, and where immune cells live.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['adaptive-immunity'],
	metrics: [
		{ key: 'target', label: 'Target' },
		{ key: 'players', label: 'Players' }
	],
	goals: [
		{ text: 'Explain allergy as an overreaction to harmless allergens', step: 2 },
		{ text: 'Describe the roles of IgE, mast cells and histamine', step: 4 },
		{ text: 'Know how allergies are treated and that anaphylaxis is an emergency', step: 5 },
		{ text: 'Give examples of autoimmune disease', step: 6 },
		{ text: 'Explain transplant rejection and matching', step: 7 },
		{ text: 'Name the primary and secondary lymphoid organs', step: 8 }
	],
	steps: [
		{
			short: 'Harmless pollen',
			chapter: 'problem',
			title: 'Sneezing at something harmless',
			body: [
				'A pollen grain carries a plant’s male cells inside a tough coat, and is often about 0.03 mm across. It has no poison and cannot infect you. Most people breathe in thousands every spring without noticing.',
				'Yet some people get weeks of sneezing, itching eyes and a streaming nose. <b>Why would the body fight something harmless?</b>'
			],
			changes: ['+ a pollen grain', '+ a person sneezing'],
			metrics: { target: '?', players: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Allergens',
			chapter: 'explore',
			title: 'A false alarm',
			body: [
				'An <b>allergy</b> is an exaggerated immune response to something that is not really a threat. The trigger is called an <b>allergen</b>. Common ones are pollen, house dust mites, flakes of pet skin, some foods and insect stings.',
				'The immune system is working perfectly; it has simply picked the wrong target. Why some people do this and others do not depends partly on genes and partly on things we only partly understand, such as early-life exposure.'
			],
			changes: ['− person', '+ three common allergens'],
			metrics: { target: 'harmless allergen', players: '?' },
			scene: { entities: allergens() }
		},
		{
			short: 'First meeting',
			chapter: 'explore',
			title: 'The first meeting sets a trap',
			body: [
				'On the first exposure, B cells in an allergic person make a special class of antibody, <b>IgE</b>, against the allergen. Nothing seems to happen.',
				'But the IgE does not float away. It attaches to <b>mast cells</b>, large cells in the skin and the linings of the nose, airways and gut, which are packed with granules of chemicals. The person is now <b>sensitised</b>.'
			],
			changes: ['− allergens', '+ a B cell making IgE', '+ a mast cell with IgE on its surface'],
			metrics: { target: 'harmless allergen', players: 'IgE, mast cells' },
			scene: { entities: sensitise() }
		},
		{
			short: 'The trap springs',
			chapter: 'explore',
			title: 'The second meeting springs it',
			body: [
				'The next time the allergen arrives, it binds to the IgE already sitting on the mast cells, bridging neighbouring antibodies. Within minutes the mast cell empties its granules.',
				'Out pours <b>histamine</b>, with <b>serotonin</b> and other chemicals. These are the same signals used in inflammation, now released all at once against a harmless grain of pollen.'
			],
			changes: [
				'− B cell',
				'+ pollen binds the IgE',
				'~ granules burst out of the mast cell: histamine'
			],
			metrics: { target: 'harmless allergen', players: 'IgE, histamine' },
			scene: { entities: trigger(true) }
		},
		{
			short: 'Symptoms',
			chapter: 'explore',
			title: 'From histamine to hay fever',
			body: [
				'Histamine makes small blood vessels leak, the nose pour out mucus, nerve endings itch and airway muscles tighten. Hence the sneezing, watery eyes, running nose and, in asthma, wheezing.',
				'Doctors use <b>antihistamines</b> (which block histamine), <b>steroids</b> (which calm the whole response) and, in emergencies, <b>adrenaline</b>. Skin-prick tests with tiny amounts of possible allergens help find the trigger.'
			],
			callout: {
				kind: 'warn',
				text: 'Anaphylaxis is a severe reaction of the whole body, within minutes: swelling of the face or throat, trouble breathing, faintness. It is an emergency: if the person carries an adrenaline auto-injector, use it at once, and call an ambulance (112 in India) even if they seem to improve.'
			},
			changes: [
				'− mast cell',
				'+ a table: what histamine does',
				'+ treatments and the anaphylaxis warning'
			],
			metrics: { target: 'harmless allergen', players: 'histamine' },
			scene: { entities: effects() }
		},
		{
			short: 'Self-attack',
			chapter: 'explore',
			title: 'When the body attacks itself',
			body: [
				'As lymphocytes mature, most that react to your own body’s molecules are removed. A few slip through, and sometimes they start attacking your own tissue. This is <b>autoimmunity</b>.',
				'In <b>rheumatoid arthritis</b>, the lining of the joints is attacked, so they become swollen, painful and stiff. In <b>type 1 diabetes</b>, T cells destroy the <b>β cells</b> of the pancreas that make insulin, often in childhood. These are long-term conditions managed by doctors; they are not caused by anything the person did.'
			],
			changes: [
				'− table',
				'+ a joint with its lining highlighted',
				'+ an islet whose β cells are being destroyed'
			],
			metrics: { target: 'your own tissue', players: 'T cells, antibodies' },
			scene: { entities: autoimmune() }
		},
		{
			short: 'Transplants',
			chapter: 'explore',
			title: 'Why a new kidney needs a match',
			body: [
				'Every cell carries marker proteins on its surface, a tissue type that varies from person to person. T cells check these markers. A transplanted kidney with very different markers is treated as foreign and attacked: <b>graft rejection</b>, a cell-mediated response.',
				'So doctors match <b>blood group</b> and <b>tissue type</b>, often finding the best match in close relatives. Even then, the patient usually takes <b>immunosuppressant</b> medicines for life to calm the attack.'
			],
			changes: [
				'− joint and islet',
				'+ your cells and two donors’ cells, with surface markers',
				'+ a T cell attacking the mismatched cell'
			],
			metrics: { target: 'a transplanted organ', players: 'T cells' },
			scene: { entities: transplant() }
		},
		{
			short: 'Where they live',
			chapter: 'explore',
			title: 'Where the immune cells live',
			body: [
				'Lymphocytes are made and mature in the <b>primary lymphoid organs</b>: the <b>bone marrow</b> and the <b>thymus</b>. The thymus is large at birth and shrinks with age, becoming very small by adulthood.',
				'They then gather in <b>secondary lymphoid organs</b>, where they meet germs: <b>lymph nodes</b> (the “glands” that swell in your neck during an infection), the <b>spleen</b>, the <b>tonsils</b>, and patches in the gut lining such as <b>Peyer’s patches</b>. Lymphoid tissue in the linings of the gut and airways (MALT) makes up about half of all the body’s lymphoid tissue.'
			],
			changes: [
				'− cells',
				'+ a body outline',
				'+ primary organs (violet)',
				'+ secondary organs (green)'
			],
			metrics: { target: '—', players: 'lymphoid organs' },
			scene: { entities: lymphoid() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Allergy</b>: an exaggerated response to a harmless <b>allergen</b> (pollen, dust mites).</li><li>First exposure: <b>IgE</b> coats <b>mast cells</b>. Next exposure: they release <b>histamine</b> and serotonin.</li><li>Treated with <b>antihistamines</b>, <b>steroids</b>, <b>adrenaline</b>; <b>anaphylaxis</b> is an emergency.</li><li><b>Autoimmunity</b>: attack on self, e.g. <b>rheumatoid arthritis</b>, <b>type 1 diabetes</b>.</li><li><b>Graft rejection</b> is cell-mediated; match blood group and tissue type, then <b>immunosuppressants</b>.</li><li><b>Primary</b> lymphoid organs: bone marrow, thymus. <b>Secondary</b>: lymph nodes, spleen, tonsils, Peyer’s patches, MALT.</li></ul>',
				'So what: the swollen “glands” in your neck during a sore throat are lymph nodes at work.'
			],
			callout: {
				kind: 'next',
				text: 'Next: HIV, which attacks the immune system itself, and cancer.'
			},
			changes: ['− body outline', '+ a table: three ways immunity misfires'],
			metrics: { target: 'allergen, self, graft', players: 'the same weapons' },
			scene: { entities: misfires() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A boy is stung by a bee and gets only a sore spot. A year later, a second sting makes his whole arm swell badly. Why the difference?',
			choices: [
				{ text: 'The second bee was more venomous' },
				{
					text: 'The first sting left IgE on his mast cells, so the second set off a histamine release',
					correct: true
				},
				{ text: 'His skin had grown thinner' }
			],
			explain:
				'The first exposure sensitises; the allergic reaction comes on later exposures, when the allergen meets IgE already on mast cells.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a primary lymphoid organ?',
			choices: [
				{ text: 'Spleen' },
				{ text: 'Tonsil' },
				{ text: 'Thymus', correct: true },
				{ text: 'Lymph node' }
			],
			explain:
				'Primary lymphoid organs, the bone marrow and thymus, are where lymphocytes are made and mature.'
		},
		{
			kind: 'choice',
			question: 'In type 1 diabetes, what does the immune system destroy?',
			choices: [
				{ text: 'The insulin-making β cells of the pancreas', correct: true },
				{ text: 'The insulin itself, in the blood' },
				{ text: 'The liver cells that store sugar' }
			],
			explain:
				'It is an autoimmune disease: T cells destroy the β cells, so little or no insulin is made.'
		},
		{
			kind: 'choice',
			question:
				'Why does a person with a kidney transplant usually take immunosuppressant medicines for life?',
			choices: [
				{ text: 'To stop the new kidney from making antibodies' },
				{ text: 'To prevent allergies to the surgery' },
				{ text: 'Because the kidney carries germs from the donor' },
				{
					text: 'Because their T cells would otherwise attack the donor tissue as foreign',
					correct: true
				}
			],
			explain:
				'Even well-matched tissue differs a little from your own, so T cells would slowly reject it.'
		}
	]
};

export default lesson;
