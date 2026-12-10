/*
 * @dfs/course-math: the math course's light catalog (titles, summaries,
 * lengths; generated manifest.ts) with on-demand lesson loaders. The web
 * app shows it at designedforscience.com/math.
 */
import { createCatalog } from '@dfs/content';
import { loaders, manifest } from './manifest';

export const course = createCatalog({ site: 'math', manifest, loaders });
