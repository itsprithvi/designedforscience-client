import type { Entity } from '@dfs/engine';
import { bioBodyGallery } from './bio-gallery-body';
import { bioCellsGallery } from './bio-gallery-cells';
import { bioGeneticsGallery } from './bio-gallery-genetics';
import { bioOrganismsGallery } from './bio-gallery-organisms';
import { bioPlantsGallery } from './bio-gallery-plants';

export interface BioItem {
	name: string;
	note: string;
	scene: { entities: Record<string, Entity> };
}

/** Every bio-2d entity in use. */
export const bioGallery: BioItem[] = [
	...bioCellsGallery,
	...bioGeneticsGallery,
	...bioPlantsGallery,
	...bioBodyGallery,
	...bioOrganismsGallery
];
