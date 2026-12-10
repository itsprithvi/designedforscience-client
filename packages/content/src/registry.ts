import { composeRegistry } from '@dfs/engine';
import { math2d } from '@dfs/kit-math-2d';
import { iso3d } from '@dfs/kit-iso-3d';
import { chem2d } from '@dfs/kit-chem-2d';
import { bio2d } from '@dfs/kit-bio-2d';

/**
 * Renderers for every entity type course content may use. Add a kit here
 * when a subject needs new visuals.
 */
export const kits = [math2d, iso3d, chem2d, bio2d];
export const registry = composeRegistry(...kits);
