import type { Entity } from '@dfs/engine';
import { alveolus, lungs } from '@dfs/kit-bio-2d';
import { circle, counter, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `lungs-and-breathing`.
 * Breathing in: diaphragm contracts and flattens, external intercostal
 * muscles lift the ribs up and out; chest volume rises, pressure inside
 * falls below the air outside, air flows in. Quiet breathing out is
 * passive (muscles relax, elastic lungs recoil). Alveolar surface very
 * roughly 50–75 m² in an adult (textbooks quote 50–100 m²); hundreds of
 * millions of alveoli; air–blood barrier well under 1 µm thick.
 * Emphysema: alveolar walls break down, sacs merge, surface shrinks.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const AIRWAY = ['trachea', 'cartilage', 'bronchi', 'bronchioles', 'alveoli', 'lungs'];

// ── Step 2: two syringes (same air, more room) ──────────────────────────────
function syringes(): Entities {
	const out: Entities = {
		b1: rect(90, 170, 200, 90, { fill: 0, width: 2.5, tone: 'ink' }),
		p1: rect(170, 174, 10, 82, { fill: 0.7, tone: 'muted', width: 1.5 }),
		r1: segment(180, 215, 330, 215, { width: 6, tone: 'muted' }),
		cap1: rect(80, 205, 10, 20, { fill: 0.7, tone: 'ink', width: 1 }),
		t1: T(190, 130, 'pushed in: crowded', 17),
		n1: T(190, 300, 'higher pressure', 16, { bold: false }),
		b2: rect(450, 170, 250, 90, { fill: 0, width: 2.5, tone: 'ink' }),
		p2: rect(640, 174, 10, 82, { fill: 0.7, tone: 'muted', width: 1.5 }),
		r2: segment(650, 215, 760, 215, { width: 6, tone: 'muted' }),
		cap2: rect(440, 205, 10, 20, { fill: 0.7, tone: 'ink', width: 1 }),
		t2: T(575, 130, 'pulled out: more room', 17),
		n2: T(575, 300, 'lower pressure', 16, { bold: false, tone: 'accent' }),
		note: T(400, 380, 'Same air sealed inside. More room means lower pressure.', 17)
	};
	// Twelve air particles in each: packed in the small one, spread in the big one.
	for (let i = 0; i < 12; i++) {
		const c = i % 4;
		const r = Math.floor(i / 4);
		out[`a${i}`] = counter(102 + c * 18 + (r % 2) * 8, 190 + r * 24, { r: 6, tone: 'blue' });
		out[`b${i}`] = counter(470 + c * 45 + (r % 2) * 18, 188 + r * 26, { r: 6, tone: 'blue' });
	}
	return out;
}

// ── Steps 7 to 9: alveoli ───────────────────────────────────────────────────
function sacs(x: number, y: number, merged: boolean, prefix: string): Entities {
	const out: Entities = {};
	if (merged) {
		out[`${prefix}0`] = circle(x - 34, y - 10, 46, { tone: 'error', filled: true });
		out[`${prefix}1`] = circle(x + 44, y + 20, 40, { tone: 'error', filled: true });
	} else
		for (let i = 0; i < 12; i++) {
			const c = i % 4;
			const r = Math.floor(i / 4);
			out[`${prefix}${i}`] = circle(x - 66 + c * 44 + (r % 2) * 10, y - 40 + r * 40, 19, {
				tone: 'error',
				filled: true
			});
		}
	return out;
}

function emphysema(): Entities {
	return {
		stem1: segment(230, 120, 230, 160, { width: 6, tone: 'muted' }),
		...sacs(230, 230, false, 'h'),
		hT: T(230, 330, 'healthy: many small sacs', 17),
		hN: T(230, 356, 'lots of surface', 16, { bold: false, tone: 'result' }),
		stem2: segment(570, 120, 570, 160, { width: 6, tone: 'muted' }),
		...sacs(570, 230, true, 'e'),
		eT: T(570, 330, 'emphysema: walls broken', 17),
		eN: T(570, 356, 'far less surface', 16, { bold: false, tone: 'error' }),
		top: T(400, 70, 'Same space, fewer and bigger sacs', 18)
	};
}

function recap(): Entities {
	return {
		l: lungs(205, 225, { s: 0.66, breath: 1, air: 'in' }),
		box: table(
			410,
			90,
			[
				['Breathing in', 'Breathing out'],
				['diaphragm contracts, flattens', 'diaphragm relaxes, domes up'],
				['ribs move up and out', 'ribs move down and in'],
				['chest bigger, pressure falls', 'chest smaller, pressure rises'],
				['air flows in', 'air flows out']
			],
			{ colW: [190, 190], rowH: 54, header: true, size: 14 }
		)
	};
}

const lesson: LessonInput = {
	id: 'lungs-and-breathing',
	title: 'Lungs have no muscles: how breathing works',
	summary:
		'Your lungs cannot pull in air by themselves. The diaphragm and rib muscles make your chest bigger, the pressure inside drops, and air rushes in to the alveoli.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['why-we-breathe'],
	metrics: [
		{ key: 'chest', label: 'Chest size' },
		{ key: 'pressure', label: 'Pressure in lungs' },
		{ key: 'air', label: 'Air flows' },
		{ key: 'area', label: 'Alveoli surface' }
	],
	goals: [
		{ text: 'Explain why air flows in when the chest gets bigger', step: 2 },
		{ text: 'Describe what the diaphragm and rib muscles do in breathing in and out', step: 3 },
		{ text: 'Trace the airway from the nose to the alveoli', step: 5 },
		{ text: 'Explain how oxygen and carbon dioxide cross the alveolus wall', step: 7 }
	],
	steps: [
		{
			short: 'No muscle to pull',
			chapter: 'problem',
			title: 'Your lungs cannot pull air in',
			body: [
				'A balloon fills because someone blows into it. Your lungs fill about 12 to 20 times a minute, but nobody blows into them, and they have <b>no muscles of their own</b> to stretch themselves open.',
				'They are soft, spongy and elastic, like a bag of tiny balloons. So what makes them fill?'
			],
			changes: ['+ the lungs and airways, alone', '+ the question'],
			metrics: { chest: '?', pressure: '?', air: '?', area: '?' },
			scene: {
				entities: {
					l: lungs(400, 235, { show: ['trachea', 'cartilage', 'bronchi', 'lungs'] }),
					q: T(690, 235, '?', 48, { tone: 'unknown' })
				}
			}
		},
		{
			short: 'More room, less push',
			chapter: 'derive',
			title: 'Same air, more room: the pressure falls',
			body: [
				'Seal the tip of a syringe and pull the plunger. The air particles inside spread into the extra room, so fewer of them hit each square centimetre of wall. The <b>pressure</b> inside falls.',
				'Let go of the tip, and air from outside, now at higher pressure, rushes in. <b>Air always flows from higher pressure to lower pressure.</b> Your chest works the same way.'
			],
			changes: ['− lungs', '+ two sealed syringes, same air in each'],
			metrics: {
				chest: '?',
				pressure: 'falls if the space grows',
				air: 'high → low pressure',
				area: '?'
			},
			scene: { entities: syringes() }
		},
		{
			short: 'Breathing in',
			chapter: 'explore',
			title: 'Breathing in: the chest gets bigger',
			body: [
				'Under your lungs is a dome-shaped sheet of muscle, the <b>diaphragm</b>. When it contracts, it flattens and moves down. At the same time, muscles between the ribs (the <b>intercostal muscles</b>) lift the ribs up and out.',
				'The chest gets bigger, the elastic lungs are pulled open with it, and the pressure inside drops below the air outside. <b>Air flows in.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Put a hand on your belly and breathe in deeply. Your belly moves out because the flattening diaphragm pushes your gut down and forward.'
			},
			changes: [
				'− syringes',
				'+ chest with ribs and diaphragm',
				'~ diaphragm flattens, ribs rise',
				'+ air arrow in'
			],
			metrics: { chest: 'bigger', pressure: 'lower than outside', air: 'in', area: '?' },
			scene: {
				entities: {
					l: lungs(375, 225, { breath: 1, air: 'in', labels: ['diaphragm', 'ribs', 'intercostal'] })
				}
			}
		},
		{
			short: 'Breathing out',
			chapter: 'explore',
			title: 'Breathing out: the chest gets smaller',
			body: [
				'Now the diaphragm relaxes and domes back up, and the ribs fall down and in. The stretched lungs spring back like a released rubber band. The chest gets smaller, the pressure inside rises above the air outside, and <b>air flows out</b>.',
				'At rest, breathing out needs no extra effort: it is the muscles relaxing and the lungs recoiling.'
			],
			callout: {
				kind: 'concept',
				text: 'When you blow out candles or run hard, other muscles of the ribs and belly squeeze the chest smaller on purpose. That is forced breathing out.'
			},
			changes: ['~ diaphragm domes up, ribs fall', '~ air arrow out'],
			metrics: { chest: 'smaller', pressure: 'higher than outside', air: 'out', area: '?' },
			scene: {
				entities: {
					l: lungs(375, 225, {
						breath: 0,
						air: 'out',
						labels: ['diaphragm', 'ribs', 'intercostal']
					})
				}
			}
		},
		{
			short: 'The airway tree',
			chapter: 'explore',
			title: 'The road in: from nose to tiny air sacs',
			body: [
				'Air enters through the nose, where hairs and sticky mucus trap dust and the air is warmed and moistened. It passes the throat and voice box into the <b>trachea</b> (windpipe), held open by C-shaped rings of cartilage.',
				'The trachea splits into two <b>bronchi</b>, one to each lung. These branch again and again into thinner <b>bronchioles</b>, which end in clusters of tiny air sacs, the <b>alveoli</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The right lung has three lobes and the left has two. The left lung is a little smaller, leaving room for the heart.'
			},
			changes: [
				'~ breath in again',
				'+ labels: trachea, cartilage, bronchi, bronchioles, alveoli',
				'− rib and diaphragm labels'
			],
			metrics: { chest: 'bigger', pressure: 'lower than outside', air: 'in', area: '?' },
			scene: {
				entities: {
					l: lungs(415, 225, { breath: 1, highlight: AIRWAY, labels: AIRWAY })
				}
			}
		},
		{
			short: 'One air sac',
			chapter: 'explore',
			title: 'Zoom in: one alveolus and its blood vessel',
			body: [
				'Each alveolus is a tiny bag of air, a fraction of a millimetre across, wrapped in a net of the thinnest blood vessels, the <b>capillaries</b>. Its wall is <b>one cell thick</b> and kept moist.',
				'An adult has hundreds of millions of alveoli. Spread flat, their surface would cover very roughly <b>50 to 75 m²</b>, the floor of a small flat, packed inside your chest.'
			],
			changes: ['− the chest', '+ one alveolus and its capillary', '+ labels'],
			metrics: { chest: '—', pressure: '—', air: '—', area: 'roughly 50–75 m²' },
			scene: { entities: { a: alveolus(400, 230, { labels: true, phase: 0 }) } }
		},
		{
			short: 'Gases swap places',
			chapter: 'derive',
			title: 'Oxygen in, carbon dioxide out, by diffusion',
			body: [
				'Blood arriving at the alveolus is low in oxygen and high in carbon dioxide; the air inside is the other way round. Each gas spreads from where there is more of it to where there is less. This spreading is <b>diffusion</b>.',
				'Oxygen diffuses into the blood and carbon dioxide diffuses out into the air, to be breathed out. A huge surface, a wall thinner than a thousandth of a millimetre, and a steady flow of blood keep it fast.'
			],
			callout: {
				kind: 'insight',
				text: 'Diffusion needs no pump and no energy from the body. The lungs only have to keep the air fresh and the blood flowing, so that the difference never runs out.'
			},
			changes: ['~ blood cells move along the capillary', '~ oxygen moves into the blood, CO₂ out'],
			metrics: { chest: '—', pressure: '—', air: '—', area: 'roughly 50–75 m²' },
			scene: { entities: { a: alveolus(400, 230, { labels: true, phase: 1 }) } }
		},
		{
			short: 'What smoking does',
			chapter: 'insight',
			title: 'Smoking breaks the walls between the air sacs',
			body: [
				'Tobacco smoke paralyses the tiny hairs (cilia) that sweep mucus and dirt out of the airways, and coats them with tar. Over years it also damages the thin walls between alveoli.',
				'The walls break down, and many small sacs merge into fewer, bigger ones. The same space now has <b>far less surface</b> for oxygen to cross. This disease is <b>emphysema</b>, and the person becomes short of breath even at rest.'
			],
			callout: {
				kind: 'warn',
				text: 'Broken alveolar walls do not grow back. Stopping smoking slows the damage and lowers the risk of lung cancer and heart disease at any age.'
			},
			changes: ['− the alveolus', '+ healthy sacs beside merged ones'],
			metrics: { chest: '—', pressure: '—', air: '—', area: 'falls in emphysema' },
			scene: { entities: emphysema() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Lungs have no muscles to fill themselves; the <b>diaphragm</b> and <b>intercostal muscles</b> change the size of the chest.</li><li>Bigger chest → lower pressure inside → air flows in. Smaller chest → higher pressure → air flows out.</li><li>Airway: nose → trachea → bronchi → bronchioles → <b>alveoli</b>.</li><li>Alveoli: huge, moist surface, walls one cell thick, wrapped in capillaries. Gases cross by <b>diffusion</b>.</li><li>Smoking breaks alveolar walls (emphysema), shrinking that surface.</li></ul>',
				'Exam words: diaphragm, intercostal muscles, trachea, bronchi, bronchioles, alveoli, diffusion, emphysema.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a fish gets oxygen from water. Why does it suffocate in air, which holds far more oxygen?'
			},
			changes: ['− sacs', '+ chest breathing in', '+ table: in and out'],
			metrics: {
				chest: 'changes',
				pressure: 'follows the chest',
				air: 'high → low',
				area: 'roughly 50–75 m²'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'When you breathe in, what happens to your diaphragm?',
			choices: [
				{ text: 'It relaxes and bulges up into the chest' },
				{ text: 'It contracts and flattens, moving down', correct: true },
				{ text: 'It stays still while the lungs inflate themselves' }
			],
			explain:
				'A contracting diaphragm flattens and moves down, making the chest bigger so the pressure inside falls and air flows in.'
		},
		{
			kind: 'choice',
			question:
				'A knife wound lets air into the space around one lung, and that lung collapses. Why can it no longer fill?',
			choices: [
				{ text: 'Its own muscles have been cut' },
				{ text: 'The windpipe to it is blocked' },
				{ text: 'The heart presses on it' },
				{
					text: 'The chest growing bigger no longer lowers the pressure around that lung',
					correct: true
				}
			],
			explain:
				'Lungs fill only because the sealed chest lowers the pressure around them; once air leaks in, the lung is not pulled open.'
		},
		{
			kind: 'choice',
			question: 'Which feature of the alveoli does NOT help oxygen get into the blood quickly?',
			choices: [
				{ text: 'A huge total surface' },
				{ text: 'Walls one cell thick' },
				{ text: 'Thick muscle in each alveolus wall', correct: true },
				{ text: 'A close net of capillaries' }
			],
			explain:
				'Alveoli have no thick muscle; fast diffusion needs a large, thin, moist surface with plenty of blood flowing past.'
		}
	]
};

export default lesson;
