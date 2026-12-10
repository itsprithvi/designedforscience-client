import type { Entity, Registry, Renderer } from './types';

/**
 * A kit is a named bundle of entity renderers (e.g. flat-2D math, isometric
 * 3D, physics). Kits are the only way to add new things to the stage.
 */
export interface Kit {
	name: string;
	renderers: Registry;
}

/** Declare a kit. Renderer keys are the entity `type` strings it handles. */
export function defineKit(name: string, renderers: Record<string, Renderer<never>>): Kit {
	return { name, renderers };
}

/** Typed helper so a renderer's entity shape is checked where it is written. */
export const defineRenderer = <E extends Entity>(render: (group: SVGGElement, entity: E) => void) =>
	({ render }) as Renderer<E>;

/** Merge kits into one registry. Two kits claiming the same entity type is a bug. */
export function composeRegistry(...kits: Kit[]): Registry {
	const registry: Registry = {};
	const owner: Record<string, string> = {};
	for (const kit of kits)
		for (const [type, renderer] of Object.entries(kit.renderers)) {
			if (owner[type])
				throw new Error(
					`Entity type "${type}" is defined by both "${owner[type]}" and "${kit.name}"`
				);
			owner[type] = kit.name;
			registry[type] = renderer;
		}
	return registry;
}
