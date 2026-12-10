/*
 * @dfs/course-botany: the botany course's light catalog (titles, summaries,
 * lengths; generated manifest.ts) with on-demand lesson loaders. The web
 * app shows it at designedforscience.com/botany.
 */
import { createCatalog } from '@dfs/content';
import { loaders, manifest } from './manifest';

export const course = createCatalog({ site: 'botany', manifest, loaders });
