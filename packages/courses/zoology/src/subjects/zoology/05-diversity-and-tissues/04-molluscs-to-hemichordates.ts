import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `molluscs-to-hemichordates`.
 * Facts: NCERT Class 11 ch. 4 §4.2.8–4.2.10. Mollusca: second largest phylum;
 * terrestrial or aquatic; bilateral, triploblastic, coelomate, organ system;
 * calcareous shell; unsegmented with head, muscular foot and visceral hump;
 * mantle over the hump; mantle cavity with feather-like gills; sensory
 * tentacles; radula (Pila, Pinctada, Sepia, Loligo, Octopus, Aplysia,
 * Dentalium, Chaetopleura). Echinodermata: calcareous ossicles (spiny
 * skin); all marine; organ system; adults radial, larvae bilateral; mouth on
 * the lower side, anus on the upper; water vascular system for locomotion,
 * food capture and transport, respiration; no excretory system (Asterias,
 * Echinus, Antedon, Cucumaria, Ophiura). Hemichordata: once a sub-phylum of
 * Chordata, now a separate non-chordate phylum; worm-like, marine;
 * proboscis, collar, trunk; stomochord in the collar "similar to notochord";
 * open circulation; gills; proboscis gland; sexes separate (Balanoglossus,
 * Saccoglossus). Campbell ch. 33–34: cephalopod arms come from the foot;
 * cuttlefish (internal cuttlebone) and squid (pen) have internal shells,
 * octopuses have lost theirs; madreporite, ring and radial canals, ampullae;
 * hemichordates and echinoderms are each other's closest relatives.
 * Pictures built from generic shapes: octopus, cuttlefish, mollusc body
 * plan, radula, sea urchin, water vascular system and tube foot,
 * bilateral larva, acorn worm, stomochord vs notochord.
 */

type Entities = Record<string, Entity>;
type Tone = 'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'muted') =>
	segment(x1, y1, x2, y2, { width: 1.5, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry = rx, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}
/** Arc of an ellipse from angle a0 to a1 (radians, y down) as an open polyline. */
function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 20) {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = a0 + ((a1 - a0) * i) / n;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}
/** A gently curving arm from (x1, y1) to (x2, y2). */
function curl(x1: number, y1: number, x2: number, y2: number, bend = 18): number[] {
	const out: number[] = [];
	const dx = x2 - x1;
	const dy = y2 - y1;
	const len = Math.hypot(dx, dy) || 1;
	for (let i = 0; i <= 10; i++) {
		const t = i / 10;
		const o = bend * Math.sin(t * Math.PI * 1.5);
		out.push(r1(x1 + dx * t + (-dy / len) * o), r1(y1 + dy * t + (dx / len) * o));
	}
	return out;
}

/** An octopus: mantle, eyes and eight arms. */
function octopus(p: string, cx: number, cy: number, k = 1): Entities {
	const out: Entities = {
		[`${p}m`]: polygon(ell(cx, cy - 50 * k, 55 * k, 65 * k), {
			tone: 'error',
			fill: 0.3,
			width: 2
		}),
		[`${p}e1`]: circle(cx - 20 * k, cy - 5 * k, 6 * k, { tone: 'ink', filled: true }),
		[`${p}e2`]: circle(cx + 20 * k, cy - 5 * k, 6 * k, { tone: 'ink', filled: true })
	};
	for (let i = 0; i < 8; i++) {
		const sx = cx + (i - 3.5) * 9 * k;
		const ex = cx + (i - 3.5) * 36 * k;
		const ey = cy + (130 - Math.abs(i - 3.5) * 14) * k;
		out[`${p}a${i}`] = polygon(
			curl(r1(sx), r1(cy + 10 * k), r1(ex), r1(ey), (i % 2 ? 14 : -14) * k),
			{
				open: true,
				width: 6 * k,
				tone: 'error'
			}
		);
	}
	return out;
}

// ── Step 1: octopus and snail ───────────────────────────────────────────────
function opening(): Entities {
	return {
		...octopus('o', 210, 220),
		sn: animal(590, 240, 'snail', { s: 1.4 }),
		oL: T(210, 390, 'octopus', 18),
		sL: T(590, 390, 'garden snail', 18),
		q: T(400, 40, 'Same phylum?', 22, { tone: 'unknown' }),
		q2: T(400, 72, 'One has a shell and crawls; the other has arms and a brain', 15, {
			bold: false
		})
	};
}

// ── Step 2: the mollusc body plan ───────────────────────────────────────────
function bodyPlan(hi = ''): Entities {
	const on = (k: string) => (hi === '' || hi === k ? 1 : 0.35);
	return {
		foot: polygon(ell(420, 320, 190, 25), {
			tone: 'accent',
			fill: 0.35,
			width: 2,
			alpha: on('foot')
		}),
		hump: polygon([...arc(450, 300, 120, 120, Math.PI, Math.PI * 2), 450, 300], {
			tone: 'given',
			fill: 0.25,
			width: 2,
			alpha: on('hump')
		}),
		cav: polygon([568, 245, 596, 252, 604, 300, 572, 300], { tone: 'blue', fill: 0.2, width: 0 }),
		gill1: segment(578, 262, 596, 265, { width: 2, tone: 'blue' }),
		gill2: segment(578, 274, 598, 277, { width: 2, tone: 'blue' }),
		gill3: segment(578, 286, 600, 289, { width: 2, tone: 'blue' }),
		mantle: polygon(arc(456, 300, 146, 128, Math.PI + 0.25, Math.PI * 2), {
			open: true,
			width: 3,
			tone: 'teal',
			dashed: true
		}),
		shell: polygon(arc(456, 300, 156, 140, Math.PI + 0.3, Math.PI * 2 - 0.02), {
			open: true,
			width: 8,
			tone: 'muted',
			alpha: on('shell')
		}),
		head: polygon(ell(270, 275, 45, 30), { tone: 'given', fill: 0.3, width: 2, alpha: on('head') }),
		tent1: segment(255, 250, 232, 195, { width: 4, tone: 'given' }),
		tent2: segment(285, 248, 298, 192, { width: 4, tone: 'given' }),
		eye: circle(232, 192, 6, { tone: 'ink', filled: true }),
		rad: rect(236, 292, 20, 8, { tone: 'accent', fill: 0.6, width: 1, alpha: on('radula') }),
		humpL: T(455, 245, 'gut, heart, kidney', 15, { bold: false }),
		shellL: T(450, 125, 'shell, made by the mantle', 16, { tone: 'muted' }),
		shellA: lead(450, 138, 450, 158),
		manL: T(618, 165, 'mantle: a fold', 15, { anchor: 'start', tone: 'teal' }),
		manL2: T(618, 185, 'of soft skin', 15, { anchor: 'start', tone: 'teal', bold: false }),
		manA: lead(614, 175, 560, 205, 'teal'),
		cavL: T(618, 255, 'mantle cavity', 15, { anchor: 'start', tone: 'blue' }),
		cavL2: T(618, 275, 'with feathery gills', 15, { anchor: 'start', tone: 'blue', bold: false }),
		cavA: lead(614, 265, 600, 275, 'blue'),
		headL: T(200, 150, 'head: tentacles, eyes', 15, { anchor: 'end', tone: 'given' }),
		headA: lead(204, 158, 230, 188, 'given'),
		radL: T(190, 340, 'rasping tongue', 15, { anchor: 'end', tone: 'accent' }),
		radL2: T(190, 360, '(radula)', 15, { anchor: 'end', bold: false, tone: 'accent' }),
		radA: lead(194, 342, 238, 300, 'accent'),
		footL: T(420, 380, 'muscular foot', 16, { tone: 'accent' }),
		visL: T(455, 222, 'visceral hump', 15, { tone: 'given' })
	};
}

// ── Step 3: the radula ──────────────────────────────────────────────────────
function radula(): Entities {
	const out: Entities = {
		ribbon: rect(150, 110, 500, 140, { tone: 'accent', fill: 0.12, width: 2 }),
		rL: T(400, 70, 'radula: a ribbon of tiny backward-pointing teeth', 17, { tone: 'accent' }),
		leaf: polygon([120, 330, 300, 300, 500, 300, 690, 330, 500, 370, 300, 370], {
			tone: 'result',
			fill: 0.25,
			width: 2
		}),
		sc1: segment(330, 320, 460, 322, { width: 2, tone: 'result', dashed: true }),
		sc2: segment(320, 338, 470, 340, { width: 2, tone: 'result', dashed: true }),
		sc3: segment(340, 354, 450, 355, { width: 2, tone: 'result', dashed: true }),
		mv: segment(400, 262, 400, 296, { arrow: 'both', width: 2.5, tone: 'accent' }),
		lL: T(400, 405, 'It scrapes food off like a file: here, a lettuce leaf', 16, { bold: false }),
		wL: T(700, 160, 'worn teeth', 15, { anchor: 'middle', tone: 'muted' }),
		wL2: T(700, 180, 'replaced', 15, { anchor: 'middle', tone: 'muted' }),
		wL3: T(700, 200, 'from behind', 15, { anchor: 'middle', tone: 'muted' })
	};
	for (let r = 0; r < 5; r++) {
		const pts: number[] = [];
		const y = 125 + r * 25;
		for (let i = 0; i <= 24; i++) pts.push(170 + i * 19, i % 2 ? y : y + 14);
		out[`row${r}`] = polygon(pts, { open: true, width: 2, tone: 'accent' });
	}
	return out;
}

// ── Step 4: one plan, three ways ────────────────────────────────────────────
function threeWays(): Entities {
	const out: Entities = {
		sn: animal(140, 170, 'snail', { s: 0.95 }),
		cb: polygon(ell(410, 170, 80, 38), { tone: 'given', fill: 0.3, width: 2 }),
		cfin: polygon(ell(410, 170, 92, 48), { tone: 'given', fill: 0, width: 1.5 }),
		cshell: polygon(ell(420, 170, 55, 13), { tone: 'muted', fill: 0.3, width: 2, dashed: true }),
		ceye: circle(345, 160, 6, { tone: 'ink', filled: true }),
		...octopus('o', 660, 150, 0.6),
		l1: T(140, 270, 'Pila, apple snail', 16),
		l1b: T(140, 294, 'shell outside;', 15, { bold: false }),
		l1c: T(140, 314, 'creeps on its foot', 15, { bold: false }),
		l2: T(400, 270, 'Sepia, cuttlefish', 16),
		l2b: T(400, 294, 'shell inside', 15, { bold: false }),
		l2c: T(400, 314, '(the cuttlebone)', 15, { bold: false }),
		l3: T(660, 270, 'Octopus', 16),
		l3b: T(660, 294, 'shell lost;', 15, { bold: false }),
		l3c: T(660, 314, 'foot became arms', 15, { bold: false }),
		ex: T(
			400,
			385,
			'Also molluscs: pearl oyster (Pinctada), squid (Loligo), chiton, tusk shell',
			15,
			{
				bold: false,
				tone: 'muted'
			}
		)
	};
	[-12, -4, 4, 12].forEach((dy, i) => {
		out[`carm${i}`] = segment(330, 170 + dy, 282, 170 + dy * 2.2, { width: 4, tone: 'given' });
	});
	out.ctent = segment(330, 172, 262, 196, { width: 2.5, tone: 'given' });
	return out;
}

// ── Step 5: echinoderms ─────────────────────────────────────────────────────
function echinoderms(): Entities {
	const out: Entities = {
		st: animal(170, 200, 'starfish', { s: 1.4 }),
		ur: circle(420, 200, 48, { tone: 'unknown', filled: true }),
		stL: T(170, 330, 'starfish (Asterias)', 16),
		urL: T(420, 330, 'sea urchin (Echinus)', 16),
		f1: T(560, 110, 'spiny skin over', 16, { anchor: 'start' }),
		f1b: T(560, 132, 'chalky plates (ossicles)', 16, { anchor: 'start', bold: false }),
		f2: T(560, 180, 'all live in the sea', 16, { anchor: 'start' }),
		f3: T(560, 230, 'no head, no brain,', 16, { anchor: 'start' }),
		f3b: T(560, 252, 'no excretory organs', 16, { anchor: 'start', bold: false }),
		f4: T(560, 300, 'often in fives', 16, { anchor: 'start' }),
		ex: T(
			400,
			395,
			'Also: sea lily (Antedon), sea cucumber (Cucumaria), brittle star (Ophiura)',
			15,
			{
				bold: false,
				tone: 'muted'
			}
		)
	};
	for (let i = 0; i < 18; i++) {
		const a = (i / 18) * Math.PI * 2;
		out[`sp${i}`] = segment(
			r1(420 + 48 * Math.cos(a)),
			r1(200 + 48 * Math.sin(a)),
			r1(420 + 80 * Math.cos(a)),
			r1(200 + 80 * Math.sin(a)),
			{ width: 2, tone: 'unknown' }
		);
	}
	return out;
}

// ── Step 6: water vascular system ───────────────────────────────────────────
function star(cx: number, cy: number, R: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 10; i++) {
		const a = -Math.PI / 2 + (i * Math.PI) / 5;
		const rr = i % 2 ? r : R;
		out.push(r1(cx + rr * Math.cos(a)), r1(cy + rr * Math.sin(a)));
	}
	return out;
}

function waterSystem(state: string) {
	const sq = state === 'squeezed';
	const cx = 240;
	const cy = 235;
	const out: Entities = {
		body: polygon(star(cx, cy, 165, 62), { tone: 'accent', fill: 0.15, width: 2 }),
		ringC: circle(cx, cy, 26, { tone: 'blue' }),
		madr: circle(cx + 40, cy - 15, 9, { tone: 'blue', filled: true }),
		stone: segment(cx + 32, cy - 12, cx + 22, cy - 10, { width: 2.5, tone: 'blue' }),
		madL: T(70, 50, 'sieve plate: sea water in', 15, { anchor: 'start', tone: 'blue' }),
		madA: lead(150, 60, cx + 36, cy - 22, 'blue'),
		ringL: T(70, 420, 'ring canal → 5 radial canals → tube feet', 15, {
			anchor: 'start',
			tone: 'blue'
		}),
		amp: polygon(ell(620, 140, sq ? 13 : 32, sq ? 11 : 26), { tone: 'blue', fill: 0.35, width: 2 }),
		foot: rect(608, 166, 24, sq ? 128 : 58, { tone: 'blue', fill: 0.25, width: 2 }),
		disc: polygon(ell(620, sq ? 296 : 226, 20, 6), { tone: 'blue', fill: 0.5, width: 2 }),
		rock: rect(520, 304, 220, 18, { tone: 'muted', fill: 0.3, width: 1.5 }),
		ampL: T(640, 92, 'bulb (ampulla)', 15, { tone: 'blue' }),
		footL: T(660, 200, 'tube foot', 15, { anchor: 'start', tone: 'blue' }),
		cap: T(630, 360, sq ? 'bulb squeezed: foot stretches,' : 'bulb full of water,', 15, {
			tone: 'accent'
		}),
		cap2: T(630, 382, sq ? 'sucker grips the rock' : 'foot short', 15, { tone: 'accent' })
	};
	if (sq) {
		out.sqA = arrow(570, 140, 600, 140, 'accent', 2.5);
		out.sqB = arrow(670, 140, 640, 140, 'accent', 2.5);
	}
	for (let k = 0; k < 5; k++) {
		const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`rad${k}`] = segment(r1(cx + 26 * c), r1(cy + 26 * s), r1(cx + 140 * c), r1(cy + 140 * s), {
			width: 2.5,
			tone: 'blue'
		});
		for (let j = 0; j < 3; j++) {
			const d = 55 + j * 28;
			out[`tf${k}${j}a`] = circle(r1(cx + d * c - 10 * s), r1(cy + d * s + 10 * c), 4, {
				tone: 'blue',
				filled: true
			});
			out[`tf${k}${j}b`] = circle(r1(cx + d * c + 10 * s), r1(cy + d * s - 10 * c), 4, {
				tone: 'blue',
				filled: true
			});
		}
	}
	return {
		scene: { entities: out },
		metrics: { phylum: 'Echinodermata', feature: sq ? 'foot extended' : 'foot relaxed' }
	};
}

// ── Step 7: larva and adult ─────────────────────────────────────────────────
function larvaAdult(): Entities {
	const larva = [
		200, 110, 250, 140, 265, 200, 255, 270, 230, 320, 200, 330, 170, 320, 145, 270, 135, 200, 150,
		140
	];
	return {
		lv: polygon(larva, { tone: 'teal', fill: 0.2, width: 2 }),
		band: polygon([165, 170, 200, 150, 235, 170, 240, 260, 200, 290, 160, 260], {
			tone: 'teal',
			fill: 0,
			width: 2,
			dashed: true
		}),
		lvCut: segment(200, 95, 200, 345, { dashed: true, width: 2, tone: 'error' }),
		lvL: T(200, 375, 'larva: swims, two-sided', 16),
		grow: arrow(310, 220, 430, 220, 'accent', 3),
		growL: T(370, 195, 'grows into', 15, { bold: false }),
		ad: animal(590, 220, 'starfish', { s: 1.3 }),
		adL: T(590, 375, 'adult: five-part, radial', 16),
		mo: T(400, 420, 'Mouth on the underside, anus on top', 15, { bold: false, tone: 'muted' })
	};
}

// ── Step 8: acorn worm ──────────────────────────────────────────────────────
function acornWorm(): Entities {
	const trunk: number[] = [];
	const bot: number[] = [];
	for (let i = 0; i <= 16; i++) {
		const x = 260 + i * 30;
		const h = 26 - i * 0.9;
		trunk.push(x, r1(210 - h + 4 * Math.sin(i / 2)));
		bot.unshift(r1(210 + h + 4 * Math.sin(i / 2)));
		bot.unshift(x);
	}
	const out: Entities = {
		prob: polygon(ell(160, 210, 62, 30), { tone: 'accent', fill: 0.35, width: 2 }),
		col: rect(214, 180, 46, 60, { tone: 'error', fill: 0.3, width: 2 }),
		trk: polygon([...trunk, ...bot], { tone: 'given', fill: 0.25, width: 2 }),
		pL: T(160, 130, 'proboscis', 16, { tone: 'accent' }),
		pA: lead(160, 142, 160, 180, 'accent'),
		cL: T(237, 290, 'collar', 16, { tone: 'error' }),
		cA: lead(237, 276, 237, 242, 'error'),
		gL: T(345, 130, 'gill slits', 16, { tone: 'blue' }),
		gA: lead(345, 142, 330, 188, 'blue'),
		tL: T(600, 290, 'trunk', 16, { tone: 'given' }),
		ex: T(400, 360, 'Balanoglossus, an acorn worm: lives in a burrow in sea-floor sand', 16, {
			bold: false
		}),
		f: T(400, 390, 'open circulation · breathes with gills · sexes separate', 15, {
			bold: false,
			tone: 'muted'
		})
	};
	for (let i = 0; i < 6; i++)
		out[`gs${i}`] = polygon(ell(280 + i * 18, 210, 4, 13), { tone: 'blue', fill: 0.4, width: 1.5 });
	return out;
}

// ── Step 9: stomochord vs notochord ─────────────────────────────────────────
function moved(): Entities {
	return {
		h: polygon([90, 130, 140, 110, 170, 115, 700, 120, 720, 130, 700, 140, 170, 145, 140, 150], {
			tone: 'given',
			fill: 0.2,
			width: 2
		}),
		hs: rect(142, 124, 26, 10, { tone: 'muted', fill: 0.7, width: 1.5 }),
		hL: T(400, 80, 'Acorn worm: a short stiff pouch in the collar (stomochord)', 16),
		hA: lead(150, 95, 155, 122),
		c: polygon([80, 280, 140, 250, 690, 260, 730, 280, 690, 300, 140, 310], {
			tone: 'teal',
			fill: 0.15,
			width: 2
		}),
		cn: rect(130, 272, 560, 14, { tone: 'muted', fill: 0.7, width: 1.5 }),
		cL: T(400, 220, 'Chordate (lancelet): a true notochord, head to tail', 16),
		rule: T(400, 365, 'NCERT: Hemichordata is a separate non-chordate phylum', 17, {
			tone: 'accent'
		}),
		rule2: T(400, 392, 'Its closest relatives are the echinoderms', 15, { bold: false })
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapTable(): Entities {
	return {
		t: table(
			20,
			50,
			[
				['', 'Mollusca', 'Echinodermata', 'Hemichordata'],
				['body', 'head, foot, hump, mantle', 'spiny, often in fives', 'proboscis, collar, trunk'],
				['skeleton', 'chalky shell (usually)', 'chalky plates in skin', 'no hard skeleton'],
				['special', 'radula; mantle cavity', 'water vascular system', 'stomochord; gill slits'],
				['symmetry', 'bilateral', 'adult radial', 'bilateral'],
				['example', 'Pila, Octopus, Sepia', 'Asterias, Echinus', 'Balanoglossus']
			],
			{ colW: [100, 225, 205, 230], rowH: 50, header: true, size: 15 }
		),
		line: T(400, 380, 'Three non-chordate phyla, each with one trademark system', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'molluscs-to-hemichordates',
	title: 'Molluscs, echinoderms and hemichordates',
	summary:
		'An octopus and a garden snail are in the same phylum. Molluscs share one body plan bent into many shapes; echinoderms move on water-powered tube feet; hemichordates are worms with gill slits that once counted as chordates.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['worms-and-arthropods'],
	metrics: [
		{ key: 'phylum', label: 'Phylum' },
		{ key: 'feature', label: 'Feature' }
	],
	goals: [
		{ text: 'Label the mollusc body plan: head, foot, visceral hump, mantle, shell', step: 2 },
		{ text: 'Explain what a radula is and does', step: 3 },
		{ text: 'Describe how the water vascular system moves tube feet', step: 6 },
		{ text: 'State that echinoderm adults are radial but larvae bilateral', step: 7 },
		{ text: 'Explain why Hemichordata is now a separate non-chordate phylum', step: 9 }
	],
	steps: [
		{
			short: 'Octopus and snail',
			chapter: 'problem',
			title: 'An octopus and a snail in one phylum?',
			body: [
				'A garden snail creeps along under its shell. An octopus has no shell, eight clever arms and one of the largest brains of any animal without a backbone.',
				'Yet zoologists put both in the same phylum, <b>Mollusca</b>, along with oysters, squid and slugs. What could they possibly share?'
			],
			changes: ['+ an octopus', '+ a garden snail'],
			metrics: { phylum: '?', feature: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Body plan',
			chapter: 'explore',
			title: 'Every mollusc is built on one plan',
			body: [
				'Molluscs are soft-bodied (<i>mollis</i> = soft), unsegmented, bilateral and coelomate, the second largest phylum after the arthropods. The body has a <b>head</b> with sensory tentacles, a <b>muscular foot</b>, and a <b>visceral hump</b> holding most organs.',
				'A fold of soft skin, the <b>mantle</b>, covers the hump and makes the chalky <b>shell</b>. The space under the mantle, the <b>mantle cavity</b>, holds feathery <b>gills</b> for breathing and getting rid of wastes.'
			],
			changes: ['− octopus and snail', '+ a general mollusc in side view, labelled'],
			metrics: { phylum: 'Mollusca', feature: 'head, foot, hump, mantle' },
			scene: { entities: bodyPlan() }
		},
		{
			short: 'The radula',
			chapter: 'explore',
			title: 'A tongue covered in teeth',
			body: [
				'In the mouth most molluscs have a <b>radula</b>: a ribbon of thousands of tiny teeth, drawn back and forth like a file. A snail scrapes leaves and algae with it.',
				'The teeth wear down at the front and new rows grow in from behind, like a conveyor belt. The radula is found only in molluscs, so it is a good test of membership.'
			],
			changes: ['− body plan', '+ a radula, magnified', '+ a leaf with scrape marks'],
			metrics: { phylum: 'Mollusca', feature: 'radula' },
			scene: { entities: radula() }
		},
		{
			short: 'Same plan, reshaped',
			chapter: 'insight',
			title: 'The octopus is a mollusc with its foot made into arms',
			body: [
				'In the apple snail <i>Pila</i>, the shell sits outside on the hump and the foot creeps. In the cuttlefish <i>Sepia</i> the shell is <b>inside</b> the body (the cuttlebone sold for pet birds). The octopus has <b>lost its shell</b>.',
				'In both, the foot has become a ring of arms round the head. That is why this group is called <b>Cephalopoda</b>, “head-foot”. Same mantle, same radula, same plan: reshaped for hunting.'
			],
			callout: {
				kind: 'tip',
				text: 'A pearl forms when a pearl oyster’s mantle coats an irritant, most often a tiny parasite rather than a grain of sand, with layer after layer of shell material (nacre).'
			},
			changes: ['− radula', '+ snail, cuttlefish and octopus side by side'],
			metrics: { phylum: 'Mollusca', feature: 'foot → arms' },
			scene: { entities: threeWays() }
		},
		{
			short: 'Echinoderms',
			chapter: 'explore',
			title: 'Echinoderms: spiny skin, all in the sea',
			body: [
				'Starfish, sea urchins, sea cucumbers, brittle stars and sea lilies form <b>Echinodermata</b> (<i>echinos</i> = spiny, <i>derma</i> = skin). Every one lives in the sea.',
				'Under the skin is a skeleton of chalky plates (<b>ossicles</b>), often bearing spines. They have no head and no brain, often a five-part body, and, unusually, no excretory organs at all.'
			],
			changes: ['− molluscs', '+ a starfish and a sea urchin', '+ their shared features'],
			metrics: { phylum: 'Echinodermata', feature: 'spiny skin' },
			scene: { entities: echinoderms() }
		},
		{
			short: 'Water power',
			chapter: 'derive',
			title: 'Tube feet run on water pressure',
			body: [
				'The trademark of echinoderms is the <b>water vascular system</b>. Sea water enters through a sieve plate on top, runs into a <b>ring canal</b> round the mouth, then out along a canal in each arm to hundreds of <b>tube feet</b>.',
				'Each tube foot has a bulb (<b>ampulla</b>) above it. Squeeze the bulb and water is forced into the foot, which stretches and grips with its sucker. Switch between the two. The system serves for moving, catching and passing food, and breathing.'
			],
			changes: [
				'− starfish and urchin',
				'+ a starfish’s water canals',
				'+ one tube foot',
				'+ switch: full or squeezed'
			],
			metrics: waterSystem('full').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Bulb',
				value: 'full',
				options: [
					{ value: 'full', label: 'Full' },
					{ value: 'squeezed', label: 'Squeezed' }
				]
			},
			scene: waterSystem('full').scene,
			live: (v) => waterSystem(String(v.state))
		},
		{
			short: 'Larva vs adult',
			chapter: 'insight',
			title: 'Two-sided babies, five-sided adults',
			body: [
				'Adult echinoderms are <b>radial</b>. But their larvae swim in the plankton and are <b>bilateral</b>, with a left and a right side.',
				'The larva changes shape completely as it settles. This bilateral start is one clue that echinoderms belong with the bilateral animals, and in fact they are much closer relatives of chordates than jellyfish are.'
			],
			changes: ['− water system', '+ a bilateral larva', '+ the radial adult it becomes'],
			metrics: { phylum: 'Echinodermata', feature: 'radial adult' },
			scene: { entities: larvaAdult() }
		},
		{
			short: 'Acorn worms',
			chapter: 'explore',
			title: 'Hemichordates: worms with gill slits',
			body: [
				'<b>Hemichordata</b> is a small group of worm-like sea animals such as <i>Balanoglossus</i>, the acorn worm. The body has three parts: a <b>proboscis</b> for burrowing, a <b>collar</b>, and a long <b>trunk</b>.',
				'Behind the collar the throat is pierced by <b>gill slits</b>, used for breathing and filtering food. Circulation is open, sexes are separate and fertilisation is external.'
			],
			changes: ['− larva and adult', '+ an acorn worm: proboscis, collar, trunk, gill slits'],
			metrics: { phylum: 'Hemichordata', feature: 'gill slits' },
			scene: { entities: acornWorm() }
		},
		{
			short: 'Why it moved',
			chapter: 'insight',
			title: 'Why NCERT moved them out of the chordates',
			body: [
				'Older books listed hemichordates as chordates, because of the gill slits and a stiff pouch in the collar, the <b>stomochord</b>, which looks like a short notochord.',
				'Closer study showed the stomochord is not a true notochord: it is an outgrowth of the gut, and there is no rod along the back. So NCERT now treats <b>Hemichordata as a separate non-chordate phylum</b>. DNA agrees, and places them next to the echinoderms.'
			],
			callout: {
				kind: 'concept',
				text: 'Classifications change when evidence improves. That is the system working, not failing.'
			},
			changes: ['− acorn worm', '+ stomochord and notochord compared'],
			metrics: { phylum: 'Hemichordata', feature: 'stomochord' },
			scene: { entities: moved() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mollusca:</b> head, muscular foot, visceral hump, mantle that makes the shell, gills in the mantle cavity, a rasping radula. Snail, cuttlefish and octopus are one plan reshaped.</li><li><b>Echinodermata:</b> all marine, spiny skin with chalky ossicles, water vascular system with tube feet; radial adults, bilateral larvae.</li><li><b>Hemichordata:</b> proboscis, collar, trunk and gill slits; the stomochord is not a notochord, so they are non-chordates.</li></ul>',
				'Exam words: mantle, visceral hump, radula, ossicles, water vascular system, ampulla, tube feet, proboscis, stomochord. Next time you eat a sea urchin or a squid, you will know which phylum is on the plate.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a sea squirt larva swims with a stiff rod down its back, then settles and loses it. Is it our relative?'
			},
			changes: ['− stomochord picture', '+ the three phyla compared'],
			metrics: { phylum: '3 phyla', feature: 'one trademark each' },
			scene: { entities: recapTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Divers find a new soft-bodied sea animal. Which pair of features would show it is a mollusc?',
			choices: [
				{ text: 'Jointed legs and an exoskeleton' },
				{ text: 'A mantle and a rasping radula', correct: true },
				{ text: 'Tube feet and spiny skin' },
				{ text: 'Gill slits and a collar' }
			],
			explain:
				'The mantle (which makes the shell) and the radula are found together only in molluscs.'
		},
		{
			kind: 'choice',
			question: 'What makes a starfish’s tube feet stretch out?',
			choices: [
				{ text: 'Muscles in each foot pull it longer' },
				{ text: 'Blood pumped by a heart' },
				{ text: 'Water forced in from the squeezed bulb above it', correct: true },
				{ text: 'Air drawn in through the sieve plate' }
			],
			explain:
				'The water vascular system is hydraulic: squeezing the ampulla pushes water into the tube foot and extends it.'
		},
		{
			kind: 'choice',
			question: 'A sea urchin larva is cut along its middle from front to back. What do you get?',
			choices: [
				{ text: 'Two mirror-image halves', correct: true },
				{ text: 'Five equal parts' },
				{ text: 'Halves that never match' }
			],
			explain: 'Echinoderm larvae are bilaterally symmetrical; only the adults are radial.'
		},
		{
			kind: 'choice',
			question: 'Why does NCERT no longer count Balanoglossus as a chordate?',
			choices: [
				{ text: 'It has no gill slits' },
				{ text: 'It lives in the sea' },
				{ text: 'It is not bilateral' },
				{ text: 'Its stomochord is not a true notochord', correct: true }
			],
			explain:
				'Hemichordates do have gill slits, but the stomochord is a gut outgrowth, not a notochord, so they are placed in their own non-chordate phylum.'
		}
	]
};

export default lesson;
