import type { Entity } from '@dfs/engine';
import type { BioDef } from '../draw';
import { heartDef } from './body-heart';
import { alveolusDef, lungsDef } from './body-breathing';
import { digestiveSystemDef, villusDef } from './body-digestion';
import { bodyOutlineDef } from './body-outline';
import { nephronDef } from './body-nephron';

export * from './body-heart';
export * from './body-breathing';
export * from './body-digestion';
export * from './body-outline';
export * from './body-nephron';

/** Every entity defined in this file (registered by index.ts). */
export const bodyDefs: BioDef<Entity>[] = [
	heartDef,
	lungsDef,
	alveolusDef,
	digestiveSystemDef,
	villusDef,
	nephronDef,
	bodyOutlineDef
] as unknown as BioDef<Entity>[];
