import type { Entity } from '@dfs/engine';
import type { BioDef } from '../draw';
import { flowerDef, plantDef, seedDef } from './plants-flower';
import { leafDef, leafSectionDef, stomaDef } from './plants-leaf';
import { rootSectionDef, stemSectionDef } from './plants-section';

export * from './plants-leaf';
export * from './plants-flower';
export * from './plants-section';

/** Every entity defined in this file (registered by index.ts). */
export const plantsDefs: BioDef<Entity>[] = [
	leafDef,
	leafSectionDef,
	stomaDef,
	flowerDef,
	plantDef,
	stemSectionDef,
	rootSectionDef,
	seedDef
] as unknown as BioDef<Entity>[];
