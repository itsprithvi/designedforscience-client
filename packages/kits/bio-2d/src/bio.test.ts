import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Entity } from '@dfs/engine';
import { describe, expect, it } from 'vitest';
import { calloutBox, textWidth, type Box } from './draw';
import { bio2d, bioBox, bioDefs } from './index';
import { FakeNode, installFakeDom, toSvg } from './test/fake-dom';

installFakeDom();

interface ZodLike {
	def: { type: string; innerType?: ZodLike; entries?: Record<string, string> };
	options?: string[];
}
const unwrap = (z: ZodLike): ZodLike =>
	z.def.innerType && (z.def.type === 'default' || z.def.type === 'optional')
		? unwrap(z.def.innerType)
		: z;

/** Variants of an entity: defaults, then each enum value and each boolean flipped. */
function variants(def: (typeof bioDefs)[number]): Entity[] {
	const shape = (def.schema as unknown as { shape: Record<string, ZodLike> }).shape;
	const out: Entity[] = [def.make({ x: 400, y: 225 })];
	const enums = Object.entries(shape)
		.map(([k, z]) => [k, unwrap(z)] as const)
		.filter(([k, z]) => z.def.type === 'enum' && k !== 'highlightTone');
	const bools = Object.entries(shape)
		.map(([k, z]) => [k, unwrap(z)] as const)
		.filter(([, z]) => z.def.type === 'boolean');
	// Every combination of the first two enums (kind × stage, etc.), the rest one at a time.
	const opts = (z: ZodLike) => z.options ?? Object.values(z.def.entries ?? {});
	const [e1, e2] = enums;
	const combos: Record<string, unknown>[] = [{}];
	if (e1)
		for (const a of opts(e1[1]))
			if (e2) for (const b of opts(e2[1])) combos.push({ [e1[0]]: a, [e2[0]]: b });
			else combos.push({ [e1[0]]: a });
	for (const [k, z] of enums.slice(2)) for (const v of opts(z)) combos.push({ [k]: v });
	for (const c of combos) {
		out.push(def.make({ x: 400, y: 225, ...c }));
		out.push(def.make({ x: 400, y: 225, labels: true, ...c }));
		for (const [k] of bools) out.push(def.make({ x: 400, y: 225, labels: true, ...c, [k]: true }));
	}
	return out;
}

function render(e: Entity) {
	const g = new FakeNode('g');
	bio2d.renderers[e.type]!.render(g as unknown as SVGGElement, e);
	return g;
}

const overlap = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

const previews: string[] = [];
// BIO_ONLY=cell,heart limits the preview page to these types.
const only = process.env.BIO_ONLY?.split(',');

describe('bio-2d entities', () => {
	for (const def of bioDefs)
		describe(def.type, () => {
			const all = variants(def);
			it('renders every variant without throwing, NaN or validation errors', () => {
				for (const e of all) {
					const g = render(e);
					const svg = toSvg(g);
					expect(svg, `${def.type} ${JSON.stringify(e)}`).not.toMatch(/NaN|undefined|Infinity/);
					expect(svg).not.toContain(`${def.type}:`);
					expect(g.all().length).toBeGreaterThan(3);
				}
			});
			it('highlights, hides and shows parts', () => {
				const e = def.make({ x: 400, y: 225, labels: true });
				const parts = [
					...new Set(
						render(e)
							.all()
							.map((n) => n.attrs['data-part'])
							.filter((p): p is string => !!p)
					)
				];
				expect(parts.length).toBeGreaterThan(0);
				const hi = render({ ...e, highlight: parts[0] }).all();
				expect(hi.some((n) => n.attrs['data-part'] === parts[0] && n.attrs.style)).toBe(true);
				const hidden = render({ ...e, hide: parts }).all();
				expect(hidden.filter((n) => n.attrs['data-part'])).toHaveLength(0);
				const only = render({ ...e, show: [parts[0]!] }).all();
				expect(new Set(only.map((n) => n.attrs['data-part']).filter(Boolean))).toEqual(
					new Set([parts[0]])
				);
			});
			it('fits the 800 × 450 stage and its labels do not overlap', () => {
				for (const e of all) {
					const b = bioBox(e)!;
					const where = `${def.type} ${JSON.stringify(e)} box ${JSON.stringify(b)}`;
					expect(b, where).toBeDefined();
					expect(b.x0, where).toBeGreaterThanOrEqual(0);
					expect(b.y0, where).toBeGreaterThanOrEqual(0);
					expect(b.x1, where).toBeLessThanOrEqual(800);
					expect(b.y1, where).toBeLessThanOrEqual(450);
					const boxes = def.callouts(e).map((c) => [c.id, calloutBox(e as never, c)] as const);
					for (let i = 0; i < boxes.length; i++)
						for (let j = i + 1; j < boxes.length; j++)
							expect(
								overlap(boxes[i]![1], boxes[j]![1]),
								`${where}: labels ${boxes[i]![0]} and ${boxes[j]![0]} overlap`
							).toBe(false);
				}
			});
			it('rejects bad props', () => {
				expect(() => def.make({ x: 'left', y: 225 })).toThrow();
				expect(() => def.make({ x: 400, y: 225, s: -1 })).toThrow();
				expect(() => def.make({ x: 400, y: 225, highlightTone: 'pink' })).toThrow();
			});
			if (!only || only.includes(def.type))
				for (const e of all.filter((_, i) => i < 2 || i % 2 === 0).slice(0, 24))
					previews.push(
						`<figure><figcaption>${def.type} ${JSON.stringify(e).replace(/</g, '&lt;').slice(0, 160)}</figcaption><svg viewBox="0 0 800 450" width="800" height="450">${toSvg(render(e))}</svg></figure>`
					);
		});
	it('estimates label width', () => expect(textWidth('nucleus')).toBeGreaterThan(40));
});

// BIO_PREVIEW=<dir> writes every variant to an HTML page for looking at.
const dir = process.env.BIO_PREVIEW;
if (dir)
	describe('preview', () =>
		it('writes', () => {
			mkdirSync(dir, { recursive: true });
			const css = `:root{--ink:#18202c;--card:#f2f5f8;--muted:#5d6878;--tone-ink:#18202c;--tone-muted:#7c8797;--tone-given:#f0b65a;--tone-unknown:#6b4fc8;--tone-result:#208a5a;--tone-error:#d13c3c;--tone-accent:#c2562b;--tone-blue:#2f6fd0;--tone-teal:#158f8a}body{font-family:system-ui;background:#fff}svg{background:#f7f8fa;border:1px solid #ccc}figure{display:inline-block;margin:6px}figcaption{font-size:11px;width:800px;overflow:hidden;white-space:nowrap}.dfm-halo{paint-order:stroke;stroke:#f7f8fa;stroke-width:4px}`;
			writeFileSync(
				join(dir, 'bio-preview.html'),
				`<!doctype html><meta charset="utf-8"><style>${css}</style>${previews.join('\n')}`
			);
		}));
