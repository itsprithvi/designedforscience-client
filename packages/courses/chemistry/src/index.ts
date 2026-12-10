/*
 * @dfs/course-chemistry: the chemistry course's light catalog (titles, summaries,
 * lengths; generated manifest.ts) with on-demand lesson loaders. The web
 * app shows it at designedforscience.com/chemistry.
 */
import { createCatalog } from '@dfs/content';
import { loaders, manifest } from './manifest';

export const course = createCatalog({ site: 'chemistry', manifest, loaders });
