/*
 * @dfs/course-zoology: the zoology course's light catalog (titles, summaries,
 * lengths; generated manifest.ts) with on-demand lesson loaders. The web
 * app shows it at designedforscience.com/zoology.
 */
import { createCatalog } from '@dfs/content';
import { loaders, manifest } from './manifest';

export const course = createCatalog({ site: 'zoology', manifest, loaders });
