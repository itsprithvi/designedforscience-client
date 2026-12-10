/*
 * @dfs/course-physics: the physics course's light catalog (titles, summaries,
 * lengths; generated manifest.ts) with on-demand lesson loaders. The web
 * app shows it at designedforscience.com/physics.
 */
import { createCatalog } from '@dfs/content';
import { loaders, manifest } from './manifest';

export const course = createCatalog({ site: 'physics', manifest, loaders });
