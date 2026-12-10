/** Semantic colour roles. Each maps to a CSS custom property (`--tone-<name>`). */
export type Tone =
	'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

/**
 * One thing on the stage. `type` selects a renderer from the registry; every
 * other field is a prop. Numeric props are tweened between steps; anything
 * else switches at the midpoint of the move phase.
 */
export interface Entity {
	type: string;
	[prop: string]: unknown;
}

/** A full snapshot of the stage for one step. Entities are keyed by stable id. */
export interface Scene {
	entities: Record<string, Entity>;
}

/** Draws one entity type into its own `<g>`. Called on every animation frame. */
export interface Renderer<E extends Entity = Entity> {
	render(group: SVGGElement, entity: E): void;
}

export type Registry = Record<string, Renderer>;
