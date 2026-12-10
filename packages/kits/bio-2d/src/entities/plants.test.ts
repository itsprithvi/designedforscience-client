import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Entity } from '@dfs/engine';
import { describe, expect, it } from 'vitest';
import { calloutBox, type Box } from '../draw';
import { bio2d, bioBox, bioDefs } from '../index';
import { FakeNode, installFakeDom, toSvg } from '../test/fake-dom';
import { flower, plant, PLANT_ARROWS, seed } from './plants-flower';
import { leafSection, stoma } from './plants-leaf';
import { rootSection } from './plants-section';

installFakeDom();

/*
 * The generic kit test covers enum and boolean props; these add the
 * numeric and list props of the plant entities (stages, arrows, openings).
 */
const cases: Entity[] = [
	...[0, 0.5, 1, 1.5, 2, 2.5, 3].flatMap((stage) =>
		(['dicot', 'monocot'] as const).flatMap((kind) => [
			seed(400, 225, kind, { stage, labels: true }),
			seed(400, 225, kind, { stage, labels: true, soil: false })
		])
	),
	...(['dicot', 'monocot'] as const).flatMap((kind) => [
		plant(400, 225, kind, { arrows: [...PLANT_ARROWS], labels: true }),
		plant(400, 225, kind, { arrows: [...PLANT_ARROWS], phase: 0.5, soil: false, flower: false })
	]),
	flower(400, 225, 'insect', { pollen: true, pollenTube: 0.6, labels: true }),
	flower(400, 225, 'wind', { pollen: true, pollenTube: 1, labels: true }),
	flower(400, 225, 'insect', { labels: ['carpel', 'stamen'] }),
	flower(400, 225, 'insect', { show: ['stamen'], highlight: 'carpel' }),
	stoma(400, 225, { open: 0, water: true, labels: true }),
	stoma(400, 225, { open: 0.5, water: true, labels: true }),
	leafSection(400, 225, { light: true, gases: true, stomaOpen: 0.3, labels: true }),
	rootSection(400, 225, 'monocot', { water: true, labels: true })
];

const overlap = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const render = (e: Entity) => {
	const g = new FakeNode('g');
	bio2d.renderers[e.type]!.render(g as unknown as SVGGElement, e);
	return g;
};

describe('plant entities: stages, arrows and openings', () => {
	it('render cleanly, fit the stage and keep labels apart', () => {
		for (const e of cases) {
			const where = JSON.stringify(e);
			const svg = toSvg(render(e));
			expect(svg, where).not.toMatch(/NaN|undefined|Infinity/);
			const b = bioBox(e)!;
			expect(
				b.x0 >= 0 && b.y0 >= 0 && b.x1 <= 800 && b.y1 <= 450,
				`${where} ${JSON.stringify(b)}`
			).toBe(true);
			const def = bioDefs.find((d) => d.type === e.type)!;
			const boxes = def.callouts(e).map((c) => [c.id, calloutBox(e as never, c)] as const);
			for (let i = 0; i < boxes.length; i++)
				for (let j = i + 1; j < boxes.length; j++)
					expect(
						overlap(boxes[i]![1], boxes[j]![1]),
						`${where}: ${boxes[i]![0]} / ${boxes[j]![0]}`
					).toBe(false);
		}
	});
	it('only draws a flower group part when its group is shown', () => {
		const parts = render(flower(400, 225, 'insect', { show: ['stamen'] }))
			.all()
			.map((n) => n.attrs['data-part'])
			.filter(Boolean);
		expect(new Set(parts)).toEqual(new Set(['anther', 'filament']));
	});
	it('grows the seedling as the stage rises', () => {
		const h = (stage: number) => bioBox(seed(400, 225, 'dicot', { stage, soil: false }))!;
		expect(h(3).y0).toBeLessThan(h(1).y0);
		expect(h(3).y1).toBeGreaterThan(h(0).y1);
	});
});

// PLANTS_PREVIEW=<dir> writes these cases to bio-preview.html (for sheet.py).
const dir = process.env.PLANTS_PREVIEW;
if (dir)
	it('writes a preview', () => {
		mkdirSync(dir, { recursive: true });
		const css = `:root{--ink:#18202c;--card:#f2f5f8;--muted:#5d6878;--tone-ink:#18202c;--tone-muted:#7c8797;--tone-given:#f0b65a;--tone-unknown:#6b4fc8;--tone-result:#208a5a;--tone-error:#d13c3c;--tone-accent:#c2562b;--tone-blue:#2f6fd0;--tone-teal:#158f8a}.dfm-halo{paint-order:stroke;stroke:#f7f8fa;stroke-width:4px}`;
		const figs = cases.map(
			(e) =>
				`<figure><figcaption>${JSON.stringify(e).slice(0, 160)}</figcaption><svg viewBox="0 0 800 450" width="800" height="450">${toSvg(render(e))}</svg></figure>`
		);
		writeFileSync(
			join(dir, 'bio-preview.html'),
			`<!doctype html><style>${css}</style>${figs.join('\n')}`
		);
	});
