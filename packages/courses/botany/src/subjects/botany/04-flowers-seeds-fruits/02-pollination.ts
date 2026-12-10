import type { Entity } from '@dfs/engine';
import { animal, flower } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, pollination.
 * Facts (NCERT Class 12 "Sexual Reproduction in Flowering Plants"; Raven):
 * pollination = transfer of pollen from anther to stigma. Self-pollination
 * (same flower, or another flower on the same plant: NCERT's autogamy and
 * geitonogamy) and cross-pollination (another plant: xenogamy). Pea flowers
 * usually pollinate themselves before the bud opens. Wind flowers: light,
 * dry, non-sticky pollen in large amounts, often feathery stigmas, anthers
 * hanging out, small dull petals, no scent or nectar (grasses, maize).
 * Water: Vallisneria, female flowers reach the surface on long stalks, male
 * flowers break off and float to them; NCERT notes most water plants (water
 * hyacinth, water lily) are pollinated by insects or wind. Birds: sunbirds,
 * hummingbirds. Bats: baobab, durian. Ophrys: a petal looks like a female
 * bee; males try to mate with it and carry pollen away (NCERT). Night
 * flowers: often pale and strongly scented, visited by moths; we do not
 * claim a specific pollinator for parijat (Nyctanthes arbor-tristis).
 * Bees: Klein et al. 2007: about 3 in 4 leading food crop types benefit at
 * least partly from animal pollination; these crops are about a third of
 * world crop production by volume. Rice, wheat and maize do not need
 * animals (wind or self).
 *
 * Built from generic shapes: the Vallisneria pond (step 7), the tube flower
 * and bat flower (step 8), the bee orchid (step 9), scent lines and moon.
 */

type Entities = Record<string, Entity>;

/** A pointed blade from (x0, y0) to (x1, y1), `w` at its widest. */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t) * (1 - 0.3 * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A wavy line (scent, wind) from (x, y), `len` long, as an open polygon. */
function wave(x: number, y: number, len: number, amp = 6): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 12; i++)
		pts.push(Math.round(x + (len * i) / 12), Math.round(y + amp * Math.sin(i * 1.3)));
	return pts;
}

// ── Step 1: a dull grass flower and a night flower ──────────────────────────
function puzzle(): Entities {
	return {
		maize: flower(210, 205, 'wind', { s: 0.9, label: 'grass: dull, no scent' }),
		night: flower(590, 205, 'insect', {
			s: 0.9,
			petalTone: 'muted',
			label: 'parijat: white, scented at night'
		}),
		moon: circle(740, 58, 22, { tone: 'given', filled: true }),
		q: text(400, 210, '?', { size: 44, tone: 'unknown' })
	};
}

// ── Step 2: what pollination is ─────────────────────────────────────────────
function moveIt(): Entities {
	return {
		f: flower(300, 230, 'insect', { pollen: true, labels: ['anther', 'stigma'] }),
		hop: segment(358, 178, 314, 146, { tone: 'accent', width: 3, arrow: 'end' }),
		info: panel(560, 150, 210, ['Pollen moves from', 'an anther', 'to a stigma'], {
			title: 'Pollination',
			size: 16,
			lineH: 30
		})
	};
}

// ── Step 3: self or cross ───────────────────────────────────────────────────
function selfCross(): Entities {
	return {
		a: flower(200, 215, 'insect', { s: 0.6, pollen: true, label: 'plant 1' }),
		b: flower(600, 215, 'insect', { s: 0.6, pollen: true, label: 'plant 2' }),
		self: segment(236, 186, 206, 166, { tone: 'blue', width: 3, arrow: 'end' }),
		cross: segment(246, 180, 594, 164, { tone: 'accent', width: 3, arrow: 'end', dashed: true }),
		bee: animal(420, 95, 'insect', { s: 0.45 }),
		selfT: text(200, 355, 'self-pollination', { size: 17, tone: 'blue' }),
		selfS: text(200, 380, 'pollen stays on the same plant', { size: 15, bold: false }),
		crossT: text(600, 355, 'cross-pollination', { size: 17, tone: 'accent' }),
		crossS: text(600, 380, 'pollen goes to another plant', { size: 15, bold: false })
	};
}

// ── Step 4: an insect flower ────────────────────────────────────────────────
function insectFlower(): Entities {
	return {
		f: flower(290, 225, 'insect', {
			pollen: true,
			labels: ['petal', 'nectary', 'anther', 'stigma']
		}),
		bee: animal(660, 95, 'insect', { s: 0.6 }),
		info: panel(
			555,
			165,
			215,
			[
				'Big, bright petals',
				'Often a scent',
				'Nectar to drink',
				'Sticky, rough pollen',
				'Anthers inside'
			],
			{
				title: 'Insect flower',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 5: a wind flower ───────────────────────────────────────────────────
function windFlower(): Entities {
	const out: Entities = {
		f: flower(300, 235, 'wind', { pollen: true, labels: ['stigma', 'anther', 'petal'] }),
		info: panel(
			550,
			140,
			220,
			[
				'Small, dull petals',
				'No scent, no nectar',
				'Light, dry pollen',
				'Huge amounts of it',
				'Anthers hang outside',
				'Feathery stigmas'
			],
			{
				title: 'Wind flower',
				size: 15,
				lineH: 30
			}
		)
	};
	[60, 95].forEach((y, i) => {
		out[`w${i}`] = segment(150 + 30 * i, y, 430 + 30 * i, y, {
			tone: 'muted',
			width: 2,
			arrow: 'end'
		});
	});
	return out;
}

// ── Step 6: water ───────────────────────────────────────────────────────────
function pond(): Entities {
	const out: Entities = {
		water: polygon([40, 170, 760, 170, 760, 410, 40, 410], { tone: 'blue', fill: 0.12, width: 0 }),
		surface: segment(40, 170, 760, 170, { tone: 'blue', width: 2.5 }),
		mud: segment(40, 410, 760, 410, { tone: 'accent', width: 3 })
	};
	// Ribbon leaves from the bottom.
	[90, 120, 600, 640, 690].forEach((x, i) => {
		out[`lf${i}`] = polygon(blade(x, 410, x + (i % 2 ? 14 : -12), 260, 7), {
			tone: 'result',
			fill: 0.4,
			width: 1.5
		});
	});
	// The female flower's long coiled stalk.
	const coil: number[] = [];
	for (let i = 0; i <= 24; i++) {
		const y = 410 - (i * 236) / 24;
		coil.push(Math.round(300 + (i < 20 ? 14 * Math.sin(i * 1.4) : 0)), Math.round(y));
	}
	out.stalk = polygon(coil, { tone: 'result', width: 2.5, open: true });
	out.fem = polygon([284, 174, 316, 174, 324, 160, 300, 168, 276, 160], {
		tone: 'error',
		fill: 0.4,
		width: 2
	});
	out.femT = text(300, 128, 'female flower', { size: 16, tone: 'error' });
	out.femS = text(300, 150, 'reaches the surface', { size: 15, bold: false });
	// Male flowers floating towards it.
	[420, 490, 560].forEach((x, i) => {
		out[`m${i}`] = circle(x, 165, 7, { tone: 'given', filled: true });
	});
	out.drift = segment(600, 140, 410, 140, { tone: 'given', width: 2, arrow: 'end' });
	out.maleT = text(560, 112, 'male flowers float to it', { size: 16, tone: 'given' });
	out.name = text(450, 300, 'Vallisneria, a pond weed', { size: 17 });
	return out;
}

// ── Step 7: birds and bats ──────────────────────────────────────────────────
function birdsBats(): Entities {
	return {
		bird: animal(175, 170, 'bird', { s: 0.7, facing: 'right' }),
		tube: polygon([262, 150, 330, 130, 336, 146, 268, 160], { tone: 'error', fill: 0.5, width: 2 }),
		tubeS: segment(334, 140, 360, 190, { tone: 'result', width: 3 }),
		birdT: text(220, 290, 'sunbirds, hummingbirds', { size: 17 }),
		birdS: text(220, 316, 'red or orange tubes, lots of nectar', { size: 15, bold: false }),
		bat: animal(600, 160, 'bat', { s: 0.8 }),
		batF: polygon(ell(600, 230, 34, 18), { tone: 'muted', fill: 0.3, width: 2 }),
		batT: text(600, 290, 'bats: baobab, durian', { size: 17 }),
		batS: text(600, 316, 'pale, open at night, strong smell', { size: 15, bold: false }),
		note: text(400, 380, 'The flower’s shape, colour and timing fit its visitor', {
			size: 16,
			tone: 'accent'
		})
	};
}

// ── Step 8: the bee orchid ──────────────────────────────────────────────────
function beeOrchid(): Entities {
	const cx = 260;
	const cy = 230;
	const out: Entities = {
		s1: polygon(blade(cx, cy - 10, cx, cy - 130, 26), { tone: 'error', fill: 0.25, width: 2 }),
		s2: polygon(blade(cx, cy - 10, cx - 110, cy - 50, 24), { tone: 'error', fill: 0.25, width: 2 }),
		s3: polygon(blade(cx, cy - 10, cx + 110, cy - 50, 24), { tone: 'error', fill: 0.25, width: 2 }),
		lip: polygon(ell(cx, cy + 55, 42, 60), { tone: 'accent', fill: 0.55, width: 2 }),
		b1: segment(cx - 36, cy + 40, cx + 36, cy + 40, { tone: 'given', width: 4 }),
		b2: segment(cx - 38, cy + 70, cx + 38, cy + 70, { tone: 'given', width: 4 }),
		head: circle(cx, cy - 12, 14, { tone: 'accent', filled: true }),
		lipL: segment(cx + 44, cy + 55, 430, 300, { tone: 'muted', width: 1.2 }),
		lipT: text(440, 300, 'one petal looks like a female bee', { size: 15, anchor: 'start' }),
		lipS: text(440, 324, 'and smells like one too', { size: 15, anchor: 'start', bold: false }),
		bee: animal(620, 150, 'insect', { s: 0.7, facing: 'left' }),
		beeT: text(620, 220, 'a male bee', { size: 16 }),
		name: text(260, 405, 'bee orchid (Ophrys)', { size: 16 })
	};
	return out;
}

// ── Step 9: night flowers ───────────────────────────────────────────────────
function nightFlower(): Entities {
	const out: Entities = {
		moon: circle(720, 60, 24, { tone: 'given', filled: true }),
		f: flower(280, 230, 'insect', { petalTone: 'muted', label: 'pale petals show in dim light' }),
		moth: animal(620, 170, 'butterfly', { s: 0.6, tone: 'muted', facing: 'left' }),
		mothT: text(620, 230, 'moth', { size: 16 })
	};
	[110, 140, 170].forEach((y, i) => {
		out[`sc${i}`] = polygon(wave(440, y + 10, 90), { tone: 'unknown', width: 2, open: true });
	});
	out.scT = text(485, 80, 'strong scent', { size: 15, tone: 'unknown' });
	return out;
}

// ── Step 10: why bees matter to farmers ─────────────────────────────────────
function farms(): Entities {
	return {
		need: panel(
			60,
			80,
			320,
			['Mango, apple, almond', 'Mustard, sunflower', 'Cucumber, pumpkin', 'Coffee, cardamom'],
			{
				title: 'Gain from animal pollinators',
				size: 16,
				lineH: 32
			}
		),
		wind: panel(420, 80, 320, ['Rice: mostly self', 'Wheat: mostly self', 'Maize: wind'], {
			title: 'Need no animals',
			size: 16,
			lineH: 32
		}),
		bee: animal(580, 320, 'insect', { s: 0.6 }),
		stat: text(220, 330, 'about 3 in 4 main food crop types', { size: 16, tone: 'accent' }),
		stat2: text(220, 356, 'benefit at least partly from animals', { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'pollination',
	title: 'Pollination: bees, wind and trickery',
	summary:
		'Grass flowers are dull and scentless; parijat is white and smells strongest after dark. Find out how pollen travels from flower to flower, and how each kind of flower fits its carrier.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['parts-of-a-flower'],
	metrics: [{ key: 'carrier', label: 'Pollen carrier' }],
	goals: [
		{ text: 'Say what pollination is', step: 2 },
		{ text: 'Tell self-pollination from cross-pollination', step: 3 },
		{ text: 'Match insect and wind flowers to their features', step: 5 },
		{ text: 'Explain why falling bee numbers worry farmers', step: 10 }
	],
	steps: [
		{
			short: 'Dull and bright',
			chapter: 'problem',
			title: 'Why so different?',
			body: [
				'Maize and grass flowers are small, greenish and have no scent at all. Night jasmine (parijat, <i>Nyctanthes arbor-tristis</i>) has white flowers that open in the evening and smell strongest after dark.',
				'Both plants need the same thing from their flowers. <b>Why do they look and behave so differently?</b>'
			],
			changes: ['+ a grass-type flower and a parijat-type flower', '+ a moon, and a “?”'],
			metrics: { carrier: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Moving pollen',
			chapter: 'explore',
			title: 'Pollen has to reach a stigma',
			body: [
				'Pollen is made in the anthers. To make seeds, it has to land on a stigma, the sticky tip of a carpel. This journey is called <b>pollination</b>.',
				'A plant cannot walk its pollen anywhere. Something else has to carry it: an animal, the wind or water. Each kind of flower is built to suit its carrier.'
			],
			changes: [
				'− the two flowers',
				'+ one flower with pollen on its anthers',
				'+ arrow: anther to stigma'
			],
			scene: { entities: moveIt() }
		},
		{
			short: 'Self or cross',
			chapter: 'explore',
			title: 'Same plant or another plant',
			body: [
				'If pollen lands on a stigma of the same flower, or another flower on the same plant, it is <b>self-pollination</b>. Pea flowers usually pollinate themselves before the bud even opens.',
				'If pollen reaches a flower on a different plant of the same kind, it is <b>cross-pollination</b>. It mixes features from two parents, so the seeds vary more. Many plants have ways to favour it, such as stigmas that ripen at a different time from their own anthers.'
			],
			changes: [
				'~ two plants’ flowers side by side',
				'+ a short arrow (self) and a long arrow (cross)',
				'+ a bee'
			],
			scene: { entities: selfCross() }
		},
		{
			short: 'Insect flowers',
			chapter: 'explore',
			title: 'Flowers built for insects',
			body: [
				'A bee visits a flower for nectar, a sugary drink, and for pollen, which bees collect as food. Big bright petals and scent help it find the flower. The nectar sits deep inside, so the bee brushes past the anthers and the stigma on the way.',
				'Insect flowers usually have <b>sticky or rough pollen</b> that clings to a hairy body, and anthers kept inside the flower.'
			],
			changes: ['~ one large insect flower, labelled', '+ panel: features of insect flowers'],
			metrics: { carrier: 'insects' },
			scene: { entities: insectFlower() }
		},
		{
			short: 'Wind flowers',
			chapter: 'explore',
			title: 'Flowers built for the wind',
			body: [
				'The wind cannot see colour or smell scent, so grass and maize flowers spend nothing on them. Their small, dull petals often barely show.',
				'Instead they make huge amounts of <b>light, dry pollen</b> from anthers that dangle outside the flower in the breeze, and <b>feathery stigmas</b> that sieve grains out of the air. Most of the pollen is wasted, which is why there is so much of it.'
			],
			callout: {
				kind: 'tip',
				text: 'Grass pollen floats far on the wind and is a common cause of hay fever. Showy insect flowers rarely are, because their heavy, sticky pollen stays put.'
			},
			changes: [
				'~ a wind flower with dangling anthers',
				'+ wind arrows',
				'~ panel: features of wind flowers'
			],
			metrics: { carrier: 'wind' },
			scene: { entities: windFlower() }
		},
		{
			short: 'Water',
			chapter: 'explore',
			title: 'Carried by water',
			body: [
				'A few plants use water. In <i>Vallisneria</i>, a pond weed, the female flower rises to the surface on a very long, coiled stalk. Male flowers break free, float up and drift on the water until some bump into a female flower.',
				'Most plants that live in water, such as water lilies and water hyacinth, still use insects or the wind, with flowers held above the surface.'
			],
			changes: [
				'− flower',
				'+ a pond with Vallisneria',
				'+ a female flower at the surface, male flowers floating to it'
			],
			metrics: { carrier: 'water' },
			scene: { entities: pond() }
		},
		{
			short: 'Birds and bats',
			chapter: 'explore',
			title: 'Birds and bats',
			body: [
				'Sunbirds in India and hummingbirds in the Americas feed on nectar. Bird flowers are often red or orange, tube-shaped and full of nectar, and many have little scent, because these birds find food mainly by sight.',
				'Some flowers, like those of the baobab in Africa and the durian in South-East Asia, are visited by bats. Bat flowers are often large, pale, open at night and strongly scented.'
			],
			changes: ['− pond', '+ a sunbird at a tube flower', '+ a bat and a pale flower'],
			metrics: { carrier: 'birds, bats' },
			scene: { entities: birdsBats() }
		},
		{
			short: 'Trickery',
			chapter: 'insight',
			title: 'A flower that cheats',
			body: [
				'The bee orchid (<i>Ophrys</i>) offers no nectar at all. One of its petals is shaped, coloured and furred like a female bee, and the flower gives off a smell like hers.',
				'Male bees land and try to mate with the petal. In the struggle, packets of pollen stick to the bee. When the fooled bee tries again on another orchid, it delivers the pollen.'
			],
			changes: ['− bird and bat', '+ a bee orchid with a bee-like petal', '+ a male bee arriving'],
			metrics: { carrier: 'fooled bees' },
			scene: { entities: beeOrchid() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Why parijat smells at night',
			body: [
				'Now the opening puzzle. Maize and grasses are pollinated by the <b>wind</b>, so bright petals and scent would do them no good.',
				'Many flowers that open at night, like parijat and jasmine, are pale and strongly scented. Pale petals show up in dim light, and scent carries in the dark. Flowers like these are often visited by <b>moths</b>, which fly at night.'
			],
			callout: {
				kind: 'warn',
				text: 'Flowers do not choose their colours. Plants whose flowers happened to suit a common visitor left more seeds, so those features spread over many generations.'
			},
			changes: ['− orchid', '+ a pale flower at night with scent lines', '+ a moth'],
			metrics: { carrier: 'wind / moths' },
			scene: { entities: nightFlower() }
		},
		{
			short: 'Bees and farms',
			chapter: 'insight',
			title: 'Why fewer bees worry farmers',
			body: [
				'Rice, wheat and maize, the world’s biggest grain crops, need no animals: they pollinate themselves or use the wind. But most fruits, many vegetables, nuts and oil seeds do better with bees and other animals.',
				'About three in four of the world’s main kinds of food crop gain at least partly from animal pollination. Together they make up roughly a third of the world’s food-crop harvest, by weight. When wild bees and honeybees decline, these harvests can shrink.'
			],
			callout: {
				kind: 'tip',
				text: 'Vanilla is an orchid. Away from its home in Mexico and Central America, its natural pollinators are missing, so farm workers pollinate vanilla flowers by hand.'
			},
			changes: [
				'− night scene',
				'+ two lists: crops that gain from animals, crops that do not',
				'+ a bee'
			],
			scene: { entities: farms() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Pollination</b> is the transfer of pollen from an anther to a stigma.</li><li><b>Self-pollination</b>: same flower or same plant. <b>Cross-pollination</b>: another plant of the same kind; it gives more varied seeds.</li><li><b>Insect flowers</b>: bright petals, scent, nectar, sticky pollen. <b>Wind flowers</b>: dull, no nectar, light pollen in huge amounts, feathery stigmas, dangling anthers.</li><li>Water (<i>Vallisneria</i>), birds and bats carry pollen too; the bee orchid (<i>Ophrys</i>) tricks male bees.</li><li>About 3 in 4 main food crop types gain from animal pollinators, so falling bee numbers matter.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a pollen grain has landed. How does it reach an egg hidden deep inside the ovary?'
			},
			changes: ['~ the insect flower and the wind flower side by side'],
			scene: {
				entities: {
					a: flower(210, 205, 'insect', { s: 0.85, pollen: true, label: 'insect flower' }),
					b: flower(590, 205, 'wind', { s: 0.85, pollen: true, label: 'wind flower' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A plant has tiny green flowers with no scent, long dangling anthers and feathery stigmas. How is it most likely pollinated?',
			choices: [
				{ text: 'By bees' },
				{ text: 'By the wind', correct: true },
				{ text: 'By sunbirds' },
				{ text: 'By moths at night' }
			],
			explain:
				'Dull, scentless flowers with exposed anthers and feathery stigmas are typical of wind pollination.'
		},
		{
			kind: 'choice',
			question: 'Pollen from one mango tree reaches a flower on a different mango tree. This is…',
			choices: [
				{ text: 'self-pollination, because both are mango trees' },
				{ text: 'fertilisation' },
				{ text: 'cross-pollination', correct: true }
			],
			explain:
				'Pollen moving to a flower on another plant of the same kind is cross-pollination; fertilisation happens later, inside the ovule.'
		},
		{
			kind: 'choice',
			question: 'If all bees vanished, which of these harvests would be hit least?',
			choices: [
				{ text: 'Almonds' },
				{ text: 'Apples' },
				{ text: 'Mustard seed' },
				{ text: 'Rice', correct: true }
			],
			explain:
				'Rice mostly pollinates itself, while almonds, apples and mustard gain from insect visits.'
		},
		{
			kind: 'choice',
			question:
				'Why does a wind-pollinated plant make far more pollen than an insect-pollinated one?',
			choices: [
				{
					text: 'The wind carries pollen in no particular direction, so most of it is lost',
					correct: true
				},
				{ text: 'Wind pollen is heavier and sinks faster' },
				{ text: 'Wind flowers have more ovules to fill' }
			],
			explain:
				'Insects carry pollen from flower to flower, but wind scatters it everywhere, so only a tiny share lands on a stigma.'
		}
	]
};

export default lesson;
