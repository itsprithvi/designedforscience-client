/*
 * Flat-2D biology kit: cells and organelles, membranes, chromosomes and
 * cell division, DNA, Punnett squares, plant structures, human organ
 * systems, microbes, animal silhouettes and life cycles. Built on the
 * math-2d drawing helpers, so labels accept `$…$` math.
 *
 * Every entity has a zod schema (props are validated and defaults filled),
 * a renderer and a factory `name(x, y, …, overrides)`. Shared props: `s`
 * (scale), `labels`, `show` / `hide` / `highlight` (part ids), `names`
 * (relabel parts) and `label` (caption). See curriculum/BIO-KIT.md.
 */
import { defineKit, type Entity } from '@dfs/engine';
import type { BioDef, Box } from './draw';
import { cellDef, organelleDef } from './entities/cell';
import { geneticsDefs } from './entities/genetics';
import { plantsDefs } from './entities/plants';
import { bodyDefs } from './entities/body';
import { organismsDefs } from './entities/organisms';

export * from './draw';
export * from './entities/cell';
export * from './entities/genetics';
export * from './entities/plants';
export * from './entities/body';
export * from './entities/organisms';

/** Every bio-2d entity definition (schema, renderer, factory, bounds). */
export const bioDefs: BioDef<Entity>[] = [
	...([cellDef, organelleDef] as unknown as BioDef<Entity>[]),
	...geneticsDefs,
	...plantsDefs,
	...bodyDefs,
	...organismsDefs
];

const byType = new Map(bioDefs.map((d) => [d.type, d]));

/** Scene bounding box (shape, labels and caption) of a bio-2d entity, or undefined. */
export const bioBox = (e: Entity): Box | undefined => byType.get(e.type)?.box(e);

/** True if this entity type belongs to the bio-2d kit. */
export const isBioType = (type: string) => byType.has(type);

export const bio2d = defineKit(
	'bio-2d',
	Object.fromEntries(bioDefs.map((d) => [d.type, d.renderer]))
);
