import type { Entity } from '@dfs/engine';
import type { BioDef } from '../draw';
import { neuronDef, synapseDef } from './organisms-nerve';
import { skeletonJointDef } from './organisms-joint';
import { microbeDef } from './organisms-microbe';
import { animalDef } from './organisms-animal';
import { lifeCycleDef } from './organisms-cycle';

export * from './organisms-nerve';
export * from './organisms-joint';
export * from './organisms-microbe';
export * from './organisms-animal';
export * from './organisms-cycle';

/** Every entity defined in this file (registered by index.ts). */
export const organismsDefs: BioDef<Entity>[] = [
	neuronDef,
	synapseDef,
	skeletonJointDef,
	microbeDef,
	animalDef,
	lifeCycleDef
] as unknown as BioDef<Entity>[];
